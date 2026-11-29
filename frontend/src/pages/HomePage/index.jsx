import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div style={{
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', // Красивый градиентный фон
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px'
    }}>
     
      {/* Главный блок */}
      <header style={{
        textAlign: 'center',
        maxWidth: '800px',
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.85)', // Полупрозрачная белая карточка
        padding: '50px 30px',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)', // Мягкая тень
        marginBottom: '40px'
      }}>
        <h1 style={{
          fontSize: '3rem',
          color: '#2c3e50',
          margin: '0 0 10px 0',
          fontWeight: '800',
          letterSpacing: '-1px'
        }}>
          Лаврова Екатерина 
        </h1>
        <h3 style={{
          fontSize: '1.5rem',
          color: '#3498db',
          margin: '0 0 20px 0',
          fontWeight: '600'
        }}>
          Частный преподаватель
        </h3>
        <p style={{
          fontSize: '1.1rem',
          color: '#7f8c8d',
          lineHeight: '1.6',
          marginBottom: '30px',
          maxWidth: '600px',
          margin: '0 auto 30px auto'
        }}>
          Помогу вашему ребенку подготовиться к школе, освоить скорочтение и исправить почерк. Индивидуальный подход и современные методики обучения.
        </p>
       
        <Link
          to="/login"
          style={{
            display: 'inline-block',
            padding: '15px 40px',
            background: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', // Градиентная кнопка
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '30px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(79, 172, 254, 0.4)', // Свечение кнопки
            transition: 'transform 0.2s', // Плавная анимация при наведении
          }}
        >
          Записаться на урок
        </Link>
      </header>

      {/* Блок с услугами */}
      <section style={{ maxWidth: '900px', width: '100%' }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '2rem',
          color: '#2c3e50',
          marginBottom: '30px'
        }}>
          Мои предметы и услуги
        </h2>
       
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', // Сетка для карточек
          gap: '20px'
        }}>
          {/* Карточка 1 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
            textAlign: 'center',
            borderTop: '4px solid #3498db'
          }}>
            <h4 style={{ fontSize: '1.2rem', color: '#2c3e50', marginTop: 0 }}>Скорочтение</h4>
            <p style={{ color: '#7f8c8d', margin: '10px 0' }}>Для детей от 4 до 12 лет</p>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2980b9' }}>800 ₽ <span style={{ fontSize: '1rem', color: '#7f8c8d', fontWeight: 'normal' }}>/ 60 мин</span></div>
          </div>

          {/* Карточка 2 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
            textAlign: 'center',
            borderTop: '4px solid #9b59b6'
          }}>
            <h4 style={{ fontSize: '1.2rem', color: '#2c3e50', marginTop: 0 }}>Подготовка к школе</h4>
            <p style={{ color: '#7f8c8d', margin: '10px 0' }}>Групповое занятие 6-7 лет</p>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#8e44ad' }}>600 ₽ <span style={{ fontSize: '1rem', color: '#7f8c8d', fontWeight: 'normal' }}>/ 60 мин</span></div>
          </div>

          {/* Карточка 3 */}
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
            textAlign: 'center',
            borderTop: '4px solid #e67e22'
          }}>
            <h4 style={{ fontSize: '1.2rem', color: '#2c3e50', marginTop: 0 }}>Письмо и почерк</h4>
            <p style={{ color: '#7f8c8d', margin: '10px 0' }}>Коррекция почерка с 6 лет</p>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#d35400' }}>800 ₽ <span style={{ fontSize: '1rem', color: '#7f8c8d', fontWeight: 'normal' }}>/ 60 мин</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}