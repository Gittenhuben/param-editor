import { ParamEditor } from '@/components';
import type { Param, Model } from './components/ParamEditor/ParamEditor';

function App() {
  const params: Param[] = [
    { id: 1, name: 'Назначение', type: 'string' },
    { id: 2, name: 'Длина', type: 'string' },
  ];

  const model: Model = {
    paramValues: [
      { paramId: 1, value: 'повседневное' },
      { paramId: 2, value: 'макси' },
    ],
    colors: [
      { id: 1, name: 'Красный', hex: '#FF0000' },
      { id: 2, name: 'Синий', hex: '#0000FF' },
      { id: 3, name: 'Зелёный', hex: '#00FF00' },
    ],
  };

  const handleModelUpdate = (updatedModel: Model) => {
    console.log('Обновлённая модель:', updatedModel);
  };

  return (
    <ParamEditor
      params={params}
      model={model}
      onModelUpdate={handleModelUpdate}
    />
  )
}

export default App
