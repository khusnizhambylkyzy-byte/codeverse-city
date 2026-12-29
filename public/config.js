// Общая база данных (Neon). Пусто = прогресс хранится только на этом устройстве.
// url  — Data API → API URL,  auth — Auth → Auth URL. Это открытые адреса. Строку подключения (postgresql://…) сюда нельзя: в ней пароль.
// Для Supabase: url — адрес проекта, key — публичный ключ (publishable или anon), auth оставить пустым.
window.CVC_CONFIG = { 
  url: 'https://ep-crimson-paper-bspgr13c.apirest.c-7.ap-southeast-1.aws.neon.tech/neondb/rest/v1',
  auth: 'https://ep-crimson-paper-bspgr13c.neonauth.c-7.ap-southeast-1.aws.neon.tech/neondb/auth',
  key: '',
};
