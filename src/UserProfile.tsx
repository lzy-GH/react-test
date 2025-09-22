import ThemeButton from './ThemeButton';
interface UserProfileProps {
  id: number;
  name: string;
  school: string;
  bio: boolean;
  style?: React.CSSProperties;
  onClick?: (id: number) => void;
}

function UserProfile(props: UserProfileProps) {
  return (
    <div style={props.style}>
      <h1>Welcome {props.name}</h1>
      <p>School: {props.school}</p>
      <button onClick={() => props.onClick?.(props.id)}>删除/恢复</button>
      <ThemeButton />
    </div>
  );
}

export default UserProfile;
