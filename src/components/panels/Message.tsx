import { For, Match, Switch } from 'solid-js';
import Panel from './Panel';
import ParameterButton from '../controls/ParameterButton';
import ParameterChoice from '../controls/ParameterChoice';
import ParameterToggle from '../controls/ParameterToggle';
import ParameterTextEntry from '../controls/ParameterTextEntry';
import ParameterSlider from '../controls/ParameterSlider';

interface Props {
  message: Function;
  updatePage: Function;
}

export default function Message(props: Props) {
  function createControl(parameter: ParameterJSON) {
    console.log(parameter);
    return [
        <Switch>
          <Match when={parameter.type === 'BooleanP'}>
            <ParameterToggle parameter={parameter} updatePage={props.updatePage}/>
          </Match>
          <Match when={parameter.type === 'ClickP'}>
            <ParameterButton parameter={parameter} updatePage={props.updatePage} />
          </Match>
          <Match
            when={
              parameter.type === 'ChoiceP' ||
              parameter.type === 'InputImageP' ||
              parameter.type === 'InputObjectsP'
            }
          >
            <ParameterChoice parameter={parameter} updatePage={props.updatePage} />
          </Match>
          <Match
            when={
              parameter.type === 'DoubleP' ||
              parameter.type == 'IntegerP' ||
              parameter.type == 'StringP'
            }
          >
            {createTextOrSliderInput(parameter)}
          </Match>
          <Match when={parameter.type === 'ParameterGroup'}>
            {createControls(parameter.collections)}
          </Match>
        </Switch>
    ];
  }

  function createControls(parameters: [ParameterJSON]) {
    return [<For each={parameters}>{(parameter) => createControl(parameter)}</For>];
  }

  function createTextOrSliderInput(parameter: ParameterJSON) {
    if (parameter.nickname.match(/(.+)S{(.+)}/) == null)
      return <ParameterTextEntry parameter={parameter} updatePage={props.updatePage} />;
    else return <ParameterSlider parameter={parameter} updatePage={props.updatePage} />;
  }

  return (
    <Panel class="flex-1 flex-wrap text-left max-w-lg z-10">
      <div class="contents">
        <For each={props.message()}>
          {(content) => (
            <Switch>
              <Match when={content.type === 'parameter'}>
                {createControl(content.data as ParameterJSON)}
              </Match>
              <Match when={content.type === 'text'}>
                <div
                  class="contents text-gray-600 text-2xl"
                  innerHTML={content.data as string}
                ></div>
              </Match>
            </Switch>
          )}
        </For>
      </div>
    </Panel>
  );
}
