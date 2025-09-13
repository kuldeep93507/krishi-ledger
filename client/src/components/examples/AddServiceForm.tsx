import AddServiceForm from '../AddServiceForm';

export default function AddServiceFormExample() {
  return (
    <AddServiceForm 
      onBack={() => console.log('Back clicked')}
      onSave={(service) => console.log('Service saved:', service)}
    />
  );
}