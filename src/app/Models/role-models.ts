export interface AbilityVariant {
  name: string;
  description: string;
  cost: number;
}

export interface Ability {
  order: number;
  name: string;
  description: string;
  study?:boolean
  cost: number;
  variants?: AbilityVariant[];
}

export interface BranchOfAbilities {
  name: string;
  abilities: Ability[];
}

export interface Role {
  id: number;
  name: string;
  descriptions: string;
  shortDescription: string;
  icon: string;
  branchesOfAbilities: BranchOfAbilities[];
  legendaryAbilities: Ability[];
}
