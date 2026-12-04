type ParameterJSON = {
  moduleid: string;
  name: string;
  nickname: string;
  value: string;
  type: string;
  classes: string;
  visible: boolean;
  choices: [string];
  collections: [ParameterJSON];
  parentGroupName: string;
  groupCollectionNumber: number;
};
