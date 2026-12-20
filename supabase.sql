-- ============================================================
-- Лабораторная 5. Таблица каталога для Supabase.
-- Выполнить в Supabase: SQL Editor -> вставить всё -> Run.
-- ============================================================

create table if not exists planets (
  id           bigserial primary key,
  slug         text not null,
  title        text not null,
  description  text not null,
  image_url    text,
  image_url_2x text,
  created_at   timestamptz default now()
);

-- RLS: анонимный ключ из кода остаётся безопасным — доступ ограничен политиками
alter table planets enable row level security;

drop policy if exists "public read planets" on planets;
create policy "public read planets" on planets
  for select using (true);

drop policy if exists "public update title" on planets;
create policy "public update title" on planets
  for update using (true) with check (true);

delete from planets;

insert into planets (slug, title, description, image_url, image_url_2x) values
('mercury','Меркурий','Самая маленькая планета системы, поверхность изрыта кратерами. Год длится всего 88 земных суток.','images/planets/mercury-480.webp','images/planets/mercury-960.webp'),
('venus','Венера','Планета-«парник»: плотная атмосфера из углекислого газа разогревает поверхность до 465 °C.','images/planets/venus-480.webp','images/planets/venus-960.webp'),
('earth','Земля','Единственная известная планета с жидкой водой на поверхности и жизнью. Один спутник — Луна.','images/planets/earth-480.webp','images/planets/earth-960.webp'),
('mars','Марс','Красная планета с крупнейшим вулканом системы — Олимпом высотой 21 км.','images/planets/mars-480.webp','images/planets/mars-960.webp'),
('jupiter','Юпитер','Газовый гигант, в 2,5 раза массивнее всех остальных планет вместе взятых. Большое Красное Пятно — вековой шторм.','images/planets/jupiter-480.webp','images/planets/jupiter-960.webp'),
('saturn','Сатурн','Владелец самых заметных колец из льда и камня. Плотность планеты меньше плотности воды.','images/planets/saturn-480.webp','images/planets/saturn-960.webp'),
('uranus','Уран','Ледяной гигант, вращающийся «лежа на боку»: его ось наклонена почти на 98 градусов.','images/planets/uranus-480.webp','images/planets/uranus-960.webp'),
('neptune','Нептун','Самая ветреная планета: скорость ветра достигает 2100 км/ч. Оборот вокруг Солнца — 165 земных лет.','images/planets/neptune-480.webp','images/planets/neptune-960.webp'),
('ceres','Церес','Крупнейший объект пояса астероидов, карликовая планета с яркими пятнами соляных отложений.','images/planets/ceres-480.webp','images/planets/ceres-960.webp'),
('io','Ио','Самый вулканически активный мир Солнечной системы, спутник Юпитера с сотней вулканов.','images/planets/io-480.webp','images/planets/io-960.webp'),
('titan','Титан','Спутник Сатурна с плотной атмосферой и метановыми озёрами на поверхности.','images/planets/titan-480.webp','images/planets/titan-960.webp'),
('triton','Тритон','Крупнейший спутник Нептуна, обращающийся в обратную сторону и извергающий криогейзеры.','images/planets/triton-480.webp','images/planets/triton-960.webp');
