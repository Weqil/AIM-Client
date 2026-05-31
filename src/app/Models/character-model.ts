import { IWeapon } from "./weapon-model";
import {IItem} from "./inventory-item-model"
import {ICloth} from   "./clotch-model"
import { Ideals } from "./idels-model";
import { Role } from "./role-models";
export interface ICharacter {
  name: string;
  age: number;
  gender: string;
  descriptionAppearance: string;
  descriptionCloth: string;
  descriptionOrigin: string;
  descriptionHistory: string;
  description: string;
  health:{
    current: number;
    max: number;
  },
  role: Role;

  weapons: IWeapon[];
  adventurePoints:{
    current: number;
    max: number;
  },
  inventory: IItem[];
  ideals: Ideals[],
  flaws: Ideals[],
  dream: string,
  cloth: ICloth[];
}
