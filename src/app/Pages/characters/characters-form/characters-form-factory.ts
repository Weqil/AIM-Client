import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";

import { ICharacter } from "src/app/Models/character-model";



export const createCharactersForm = (fb: FormBuilder, character?:ICharacter) => {
  return fb.group({
    name: new FormControl(character?.name || '', [Validators.required]),
    age: new FormControl(character?.age || '', [Validators.required]),
    gender: new FormControl(character?.gender || '', [Validators.required]),
    description: new FormControl(character?.description || '', ),
    descriptionAppearance: new FormControl(character?.descriptionAppearance || '', [Validators.required]),
    descriptionCloth: new FormControl(character?.descriptionCloth || '', [Validators.required]),
    descriptionOrigin: new FormControl(character?.descriptionOrigin || '', [Validators.required]),
    descriptionHistory: new FormControl(character?.descriptionHistory || '', [Validators.required]),
    health: new FormGroup({
      current: new FormControl(character?.health?.current || 0, [Validators.required]),
      max: new FormControl(character?.health?.max || 0, [Validators.required]),
    }),
    role: new FormControl(character?.role || {}, [Validators.required]),
    weapons: new FormArray(character?.weapons.map(weapon => new FormGroup({
      name: new FormControl(weapon.name || '', [Validators.required]),
      damage: new FormControl(weapon.damage || 0, [Validators.required]),
      type: new FormControl(weapon.type || '', [Validators.required]),
    })) || [], [Validators.required]),
    adventurePoints: new FormGroup({
      current: new FormControl(character?.adventurePoints?.current || 0, [Validators.required]),
      max: new FormControl(character?.adventurePoints?.max || 0, [Validators.required]),
    }),
    inventory: new FormArray(character?.inventory.map(item => new FormGroup({
      name: new FormControl(item.name || '', ),
      description: new FormControl(item.description || '', ),
      type: new FormControl(item.type || '', ),
      damage: new FormControl(item.damage || 0, ),
      armor: new FormControl(item.armor || 0, ),

    })) || Array.from({ length: 12 }, () => new FormGroup({
      name: new FormControl('',),
      description: new FormControl('',),
      type: new FormControl('',),
      damage: new FormControl(0,),
      armor: new FormControl(0,),
    })), [Validators.required]),
    ideals: new FormArray(character?.ideals.map(ideal => new FormGroup({
      name: new FormControl(ideal.name || '', [Validators.required]),
      description: new FormControl(ideal.description || '', [Validators.required]),
      slogan: new FormControl(ideal.slogan || '', [Validators.required]),
    })) || [], [Validators.required]),
    flaws: new FormArray(character?.flaws.map(flaw => new FormGroup({
      name: new FormControl(flaw.name || '', [Validators.required]),
      description: new FormControl(flaw.description || '', [Validators.required]),
      slogan: new FormControl(flaw.slogan || '', [Validators.required]),
    })) || [], [Validators.required]),
    dream: new FormControl(character?.dream || '', [Validators.required]),
    cloth: new FormArray((character?.cloth || []).map(cloth => new FormGroup({
      name: new FormControl(cloth.name || '', [Validators.required]),
      description: new FormControl(cloth.description || '', [Validators.required]),
      bodyPart: new FormControl(cloth.bodyPart || '', [Validators.required]),
      armor: new FormControl(cloth.armor || 0, [Validators.required]),
    })) || [], [Validators.required]),
  })
}
