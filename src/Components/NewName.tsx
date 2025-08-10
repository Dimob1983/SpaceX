import { DataProps } from './GetData';

type NewNameProps = {
  newName: DataProps;
};

export default function NewName({ newName }: NewNameProps) {
  const { title, quantity } = splitNameQuantity(newName.name);

  return (
    <div>
      <span style={{ color: '#212529', fontWeight: '600', fontSize: '18px' }}>{title}</span>
      <span style={{ marginLeft: 12, color: '#868E96' }}>{quantity}</span>
    </div>
  );
}

function splitNameQuantity(name: string): { title: string; quantity: string } {
  const parts = name.split(/\s*-\s*/); // /\s*-\s*/ регулярку взял из нета.  Находит в строке все места, где дефис окружен пробелами (или не окружен ими). Затем метод split() делит строку
  return {
    title: parts[0],
    quantity: parts[1] || '',
  };
}
