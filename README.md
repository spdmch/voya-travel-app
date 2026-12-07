# VOYA — Travel beyond limits

Вебзастосунок туристичної агенції з підключеною хмарною базою даних **Firebase Realtime Database**, авторизацією користувачів та особистим кабінетом.

## Структура в базі даних Firebase:
- `/tours` — каталог усіх 8 турів
- `/users` — зареєстровані користувачі, їхні профілі та бонусні милі
- `/bookings` — бронювання турів із прив'язкою до email користувача

## Як запустити:
1. У першому терміналі:
```bash
cd backend
chmod +x run-backend.sh
./run-backend.sh
```
2. У другому терміналі:
```bash
cd frontend
npm install
npm run dev
```
# voya-travel-app
