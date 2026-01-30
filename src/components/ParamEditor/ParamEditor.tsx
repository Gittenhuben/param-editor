import styles from './ParamEditor.module.css';
import { Component } from 'react';

export interface Param {
  id: number;
  name: string;
  type: 'string';
}

interface ParamValue {
  paramId: number;
  value: string;
}

interface Color {
  id: number;
  name: string;
  hex: string;
}

export interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

interface Props {
  params: Param[];
  model: Model;
  onModelUpdate?: (model: Model) => void;
}

interface State {
  paramValues: ParamValue[];
}

export class ParamEditor extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      paramValues: this.props.model.paramValues.slice(),
    };
  }

  public getModel(): Model {
    return {
      paramValues: this.state.paramValues,
      colors: this.props.model.colors,
    };
  }

  private handleChange = (paramId: number, value: string) => {
    const newParamValues = this.state.paramValues.map(pv =>
      pv.paramId === paramId ? { paramId, value } : pv
    );
    this.setState({ paramValues: newParamValues }, () => {
      this.props.onModelUpdate?.(this.getModel());
    });
  };

  render() {
    const { params } = this.props;
    const { paramValues } = this.state;

    const valueMap = new Map(paramValues.map(pv => [pv.paramId, pv.value]));

    return (
      <div className={styles.editor}>
        {params.map(param => (
          <div className={styles.row} key={param.id}>
            <label className={styles.label}>{param.name}</label>
            <input
              className={styles.input}
              type="text"
              value={valueMap.get(param.id) || ''}
              onChange={event => this.handleChange(param.id, event.target.value)}
            />
          </div>
        ))}
      </div>
    );

  }
}

export default ParamEditor;