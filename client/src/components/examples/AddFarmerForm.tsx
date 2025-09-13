import AddFarmerForm from '../AddFarmerForm';

export default function AddFarmerFormExample() {
  return (
    <AddFarmerForm 
      onBack={() => console.log('Back clicked')}
      onSave={(farmer) => console.log('Farmer saved:', farmer)}
    />
  );
}