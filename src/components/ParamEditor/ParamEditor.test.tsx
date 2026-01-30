import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import ParamEditor, { type Param, type Model } from './ParamEditor';

describe('ParamEditor', () => {
  test('Отображение полей по params', () => {
    const params: Param[] = [
      { id: 1, name: 'Назначение', type: 'string' },
      { id: 2, name: 'Длина', type: 'string' },
    ];

    render(<ParamEditor params={params} model={{ paramValues: [], colors: [] }} />);

    params.forEach(param => {
      expect(screen.getByText(param.name)).toBeInTheDocument();
    });

    expect(screen.getAllByRole('textbox')).toHaveLength(params.length);
  });

  test('Корректная инициализация значения из model.paramValues', () => {
    const params: Param[] = [
      { id: 1, name: 'Назначение', type: 'string' },
      { id: 2, name: 'Длина', type: 'string' },
    ];

    const model = {
      paramValues: [
        { paramId: 1, value: 'повседневное' },
        { paramId: 2, value: 'макси' },
      ],
      colors: [],
    };

    render(<ParamEditor params={params} model={model} />);

    expect(screen.getByDisplayValue('повседневное')).toBeInTheDocument();
    expect(screen.getByDisplayValue('макси')).toBeInTheDocument();
  });

  test('Возврат корректного результата getModel() после изменений', async () => {
    const params: Param[] = [
      { id: 1, name: 'Назначение', type: 'string' },
      { id: 2, name: 'Длина', type: 'string' },
    ];

    const initialModel: Model = {
      paramValues: [
        { paramId: 1, value: 'повседневное' },
        { paramId: 2, value: 'макси' },
      ],
      colors: [],
    };

    const handleModelUpdate = jest.fn();

    render(
      <ParamEditor
        params={params}
        model={initialModel}
        onModelUpdate={handleModelUpdate}
      />,
    );

    const inputs = screen.getAllByRole('textbox');

    await userEvent.clear(inputs[0]);
    await userEvent.clear(inputs[1]);

    await userEvent.type(inputs[0], 'новое назначение');
    await userEvent.type(inputs[1], 'новая длина');

    fireEvent.change(inputs[0]);
    fireEvent.change(inputs[1]);

    expect(handleModelUpdate).toHaveBeenCalledWith({
      paramValues: [
        { paramId: 1, value: 'новое назначение' },
        { paramId: 2, value: 'новая длина' },
      ],
      colors: [],
    });
  });
});
