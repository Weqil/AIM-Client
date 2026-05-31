import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ability, AbilityVariant, BranchOfAbilities } from 'src/app/Models/role-models';
import { RustyFrameComponent } from '../../Frames/rusty-frame/rusty-frame.component';
import { AbillitySectionComponent } from '../abillity-section/abillity-section.component';



@Component({
  selector: 'app-abillity-branch',
  templateUrl: './abillity-branch.component.html',
  styleUrls: ['./abillity-branch.component.scss'],
  imports:[RustyFrameComponent,AbillitySectionComponent]
})
export class AbillityBranchComponent  implements OnInit {

  constructor() { }
  @Output() deleteAbillity = new EventEmitter<Ability>();
  @Output() studyAbillity = new EventEmitter<Ability>();
  @Input() abillityBranch?:BranchOfAbilities;
  @Input() freeAbillitiesPoints: number = 0;
  findParentAbility(ability: Ability, branch: BranchOfAbilities): Ability | null {
    return branch.abilities.find(a => a.order === ability.order - 1) || null;
  }
  findChildAbillity(ability: Ability, branch: BranchOfAbilities): Ability | null {
    return branch.abilities.find(a => a.order === ability.order + 1) || null;
  }
  canStudy(ability: Ability, branch: BranchOfAbilities): boolean {
    const parentAbility = this.findParentAbility(ability, branch);
    if ((parentAbility?.study || ability.order === 1) && this.freeAbillitiesPoints > 0 && ability.study !== true)  {
      return true;
    }
    return false;
  }
  canDeleteAbillity(ability: Ability, branch: BranchOfAbilities): boolean {
    const childAbility = this.findChildAbillity(ability, branch);
    if ((childAbility?.study !== true || ability.order === branch.abilities.length )&& ability.study === true) {
      return true;
    }
    return false;
  }
  ngOnInit() {}

}
