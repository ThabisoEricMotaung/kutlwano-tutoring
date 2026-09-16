-- General lesson-request inquiries submitted from /contact#book. Distinct from
-- festive_purchases: no payment, package or consent-versioning fields - this is
-- a lightweight "please contact me" request, not a paid booking.
create table if not exists lesson_requests (
  id bigserial primary key,
  reference varchar(20) unique not null,
  learner_name varchar(100) not null,
  student_type varchar(20) not null,
  grade_level varchar(60) not null,
  subject varchar(80) not null,
  learning_goal text not null default '',
  preferred_times varchar(300) not null,
  contact_name varchar(100) not null,
  email varchar(100) not null,
  phone varchar(30) not null,
  privacy_accepted_at timestamptz not null,
  status varchar(20) not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists lesson_requests_status_idx on lesson_requests(status);
create index if not exists lesson_requests_created_at_idx on lesson_requests(created_at);

-- Note on status values (kept flexible, not a check constraint, matching
-- festive_purchases' convention): 'new' -> 'contacted' -> 'scheduled' -> 'closed'
