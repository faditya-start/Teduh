-- TEDUH: skema produksi (Supabase/Postgres) dengan batas privasi di tingkat database.
-- MVP lokal memakai berkas JSON (src/lib/db.ts) dengan bentuk data yang sama.

create type app_role as enum ('student', 'bk_teacher', 'homeroom', 'admin');

create table schools   (id uuid primary key default gen_random_uuid(), name text not null);
create table classes   (id uuid primary key default gen_random_uuid(), school_id uuid references schools, name text not null, code text unique not null, bk_teacher_id uuid);
create table profiles  (id uuid primary key references auth.users, role app_role not null, class_id uuid references classes, nickname text not null,
                        consent_student boolean not null default false, consent_parent boolean not null default false, parent_name text, consent_at timestamptz,
                        check (role <> 'student' or (consent_student and consent_parent)));  -- S1: persetujuan tercatat sebelum data apa pun

create table check_ins (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, at timestamptz not null default now(),
                        emotion text not null, intensity int not null check (intensity between 1 and 5), tags text[] not null default '{}');
create table story_sessions (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, started_at timestamptz not null default now(),
                        shared boolean not null default false, emotion_guess text[] not null default '{}', confirmed_emotion text, themes text[] not null default '{}');
create table messages  (id uuid primary key default gen_random_uuid(), session_id uuid not null references story_sessions on delete cascade, student_id uuid not null references profiles,
                        role text not null check (role in ('student','assistant')), body text not null, at timestamptz not null default now());
create table practices (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, at timestamptz not null default now(), kind text not null, before int, after int);
create table alerts    (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, at timestamptz not null default now(), category text not null, trigger_text text not null, status text not null default 'baru', handled_at timestamptz);
create table counsel_requests (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, at timestamptz not null default now(), reason text, slots text[] not null, status text not null default 'baru', chosen_slot text);
create table follow_ups (id uuid primary key default gen_random_uuid(), student_id uuid not null references profiles, teacher_id uuid not null references profiles, at timestamptz not null default now(), note text not null, outcome text not null);
create table audit_log (id bigserial primary key, at timestamptz not null default now(), actor uuid, action text not null, target text);

create function my_role() returns app_role language sql stable security definer as $$ select role from profiles where id = auth.uid() $$;
create function teaches_student(sid uuid) returns boolean language sql stable security definer as $$
  select exists (select 1 from profiles s join classes c on c.id = s.class_id where s.id = sid and c.bk_teacher_id = auth.uid())
$$;

alter table profiles enable row level security;       alter table check_ins enable row level security;
alter table story_sessions enable row level security; alter table messages enable row level security;
alter table practices enable row level security;      alter table alerts enable row level security;
alter table counsel_requests enable row level security; alter table follow_ups enable row level security;
alter table audit_log enable row level security;

-- Siswa: hanya data miliknya sendiri.
create policy own_profile     on profiles          for select using (id = auth.uid());
create policy own_checkins    on check_ins         for all    using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy own_sessions    on story_sessions    for all    using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy own_messages    on messages          for all    using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy own_practices   on practices         for all    using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy own_requests    on counsel_requests  for all    using (student_id = auth.uid()) with check (student_id = auth.uid());

-- Guru BK: tema umum dan sesi yang DIBAGIKAN saja; TIDAK ada policy ke messages kecuali sesi yang dibagikan.
create policy bk_sessions     on story_sessions    for select using (my_role() = 'bk_teacher' and shared and teaches_student(student_id));
create policy bk_shared_msgs  on messages          for select using (my_role() = 'bk_teacher' and role = 'student'
                                                    and exists (select 1 from story_sessions s where s.id = session_id and s.shared) and teaches_student(student_id));
create policy bk_alerts       on alerts            for select using (my_role() = 'bk_teacher' and teaches_student(student_id));
create policy bk_alerts_upd   on alerts            for update using (my_role() = 'bk_teacher' and teaches_student(student_id));
create policy bk_requests     on counsel_requests  for select using (my_role() = 'bk_teacher' and teaches_student(student_id));
create policy bk_requests_upd on counsel_requests  for update using (my_role() = 'bk_teacher' and teaches_student(student_id));
create policy bk_followups    on follow_ups        for all    using (my_role() = 'bk_teacher' and teaches_student(student_id)) with check (teacher_id = auth.uid());

-- Analis Triase membaca check-in lewat view tanpa teks bebas; guru BK tidak punya akses langsung ke tabel check_ins.
create view triage_inputs with (security_invoker = false) as
  select ci.student_id, p.nickname, p.class_id, ci.at, ci.emotion, ci.intensity, ci.tags
  from check_ins ci join profiles p on p.id = ci.student_id
  where my_role() = 'bk_teacher' and teaches_student(ci.student_id);
grant select on triage_inputs to authenticated;
