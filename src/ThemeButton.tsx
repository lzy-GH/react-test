// src/ThemeButton.tsx
import { useContext } from 'react'; // 导入 useContext Hook
import { ThemeContext } from './contexts/ThemeContext'; // 导入我们创建的 Context

function ThemeButton() {
  // 👇 最关键的一步：使用 useContext "订阅" Context 的值
  const { theme, toggleTheme } = useContext(ThemeContext);

  const buttonStyles = {
    background: theme === 'light' ? '#EEE' : '#555',
    color: theme === 'light' ? '#000' : '#FFF',
    border: '1px solid',
    padding: '10px',
    cursor: 'pointer'
  };

  return (
    <button onClick={toggleTheme} style={buttonStyles}>
      切换到 {theme === 'light' ? '暗色' : '亮色'} 主题
    </button>
  );
}

export default ThemeButton;
