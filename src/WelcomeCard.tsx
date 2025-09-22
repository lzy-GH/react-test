interface WelcomeCardProps {
  name: string;
  school: string;
}

function WelcomeCard(props: WelcomeCardProps) {
  return (
    <div>
      <h1>Welcome {props.name}</h1>
      <p>School: {props.school}</p>
    </div>
  );
}

export default WelcomeCard;
