import { Component, Input, input, OnInit } from '@angular/core';
import { AbillityBranchComponent } from 'src/app/components/Shared/FantasyUI/Abillities/abillity-branch/abillity-branch.component';
import { UserStaticSectionComponent } from 'src/app/components/Shared/user-static-section/user-static-section.component';
import { ICharacter } from 'src/app/Models/character-model';
import { Ability, Role } from 'src/app/Models/role-models';
import { SimpleChanges } from '@angular/core';
import { freePoints } from 'src/app/data/free-points';

@Component({
  selector: 'app-abilities-role',
  templateUrl: './abilities-role.component.html',
  styleUrls: ['./abilities-role.component.scss'],
  imports:[AbillityBranchComponent, UserStaticSectionComponent]
})
export class AbilitiesRoleComponent  implements OnInit {
  @Input() role?:Role
  @Input() character?:ICharacter
  @Input() freeAbillitiesPoints:number = freePoints.abillities
  @Input() maxAbillitiesPoints:number = freePoints.abillities
  @Input() freeOzPoints:number = freePoints.oz
  @Input() freeOpPoints:number = freePoints.op
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['role']) {
      console.log(this.role);
      this.resetAbillitiesPoints()
    }
  }

  constructor() { }
  deleteAbillity(ability: Ability) {
   this.freeAbillitiesPoints++;
   ability.study = false;
  }
  resetAbillitiesPoints() {
    this.freeAbillitiesPoints = freePoints.abillities
  }
  studyAbillity(ability: Ability) {
    this.freeAbillitiesPoints--;
    ability.study = true;
  }
  ngOnInit() {}

}
