import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  return (
    <LoginForm 
      onAdminLogin={() => console.log('Admin logged in')}
      onFarmerLogin={() => console.log('Farmer logged in')}
    />
  );
}