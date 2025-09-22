// import WelcomeCard from './WelcomeCard';
import UserProfile from './UserProfile';
import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from './contexts/ThemeContext';
function App() {
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [users, setUsers] = useState([
    {
      id: 1,
      name: '张三',
      school: '北京大学',
      bio: false
    },
    {
      id: 2,
      name: '李四',
      school: '清华大学',
      bio: true
    },
    {
      id: 3,
      name: '王五',
      school: 'ddd',
      bio: false
    }
  ]);

  useEffect(() => {
    console.log(users);
    console.log('正在获取狗狗图片...');

    fetch('https://dog.ceo/api/breeds/image/random')
      .then((res) => res.json())
      .then((data) => {
        setImageUrl(data.message); // 更新 state
        setLoading(false); // 更新 loading 状态
      });

    const interval = setInterval(() => {
      console.log('正在获取狗狗图片...');
    }, 1000);

    return () => {
      console.log('组件卸载');
      clearInterval(interval);
    };
  }, [users]);

  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((theme) => (theme === 'light' ? 'dark' : 'light'));
  };

  const themeContextValue = {
    theme,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <h1>Welcome to React</h1>
      {loading ? <p>Loading...</p> : <img src={imageUrl} alt="Random Dog" />}
      {users.map((user) => (
        <UserProfile
          key={user.id}
          id={user.id}
          name={user.name}
          school={user.school}
          bio={user.bio}
          style={user.bio ? { textDecoration: 'line-through' } : {}}
          onClick={(id) => {
            setUsers(
              users.map((item) => {
                if (item.id === id) {
                  return {
                    ...item,
                    bio: !item.bio
                  };
                }
                return item;
              })
            );
          }}
        />
      ))}
    </ThemeContext.Provider>
  );
}

export default App;
