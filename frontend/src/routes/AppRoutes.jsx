import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import RegPage from '../pages/RegPage'
import UserPage from '../pages/UserPage'
import AdminPage from '../pages/AdminPage' // Импортируем админку

function AppRoutes() {
  return (
    <Routes>
      {/* Главная страница (приветствие) */}
      <Route path="/" element={<HomePage />} />
     
      {/* Вход и Регистрация */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegPage />} />
     
      {/* Личный кабинет ученика */}
      <Route path="/profile" element={<UserPage />} />
     
      {/* Страница просмотра конкретного пользователя (которая уже была) */}
      <Route path="/users/:id" element={<UserPage />} />
     
      {/* Админка (управление пользователями) */}
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  )
}

export default AppRoutes