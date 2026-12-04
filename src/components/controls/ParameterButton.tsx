import { twMerge } from 'tailwind-merge';
import { sendParameter } from '../../lib/util';

interface Props {
  parameter: ParameterJSON;
  updatePage: Function;
}

export default function ParameterButton(props: Props) {
  return (
    <button
      class={twMerge(`cursor-pointer h-12 w-auto rounded-xl bg-cyan-500 text-3xl text-white border-none
      disabled:opacity-50 disabled:hover:bg-violet-500 transition duration-150 ease-in-out
      hover:scale-110 disabled:hover:scale-100 hover:bg-orange-500 ${props.parameter.classes ?? ''}`)}
      name="fname"
      innerHTML={props.parameter.nickname}
      onClick={() =>
        sendParameter(
          props.parameter.moduleid,
          props.parameter.name,
          'true',
          props.parameter.parentGroupName,
          props.parameter.groupCollectionNumber,
          props.updatePage
        )
      }
    />
  );
}
