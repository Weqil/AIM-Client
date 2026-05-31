import { Component, inject, Input, OnInit } from '@angular/core';
import { IonLabel, IonSegment, IonSegmentButton, IonSegmentContent, IonSegmentView, IonInput, IonList, IonItem, IonRadioGroup, IonRadio, IonTextarea, IonTitle, IonButton } from '@ionic/angular/standalone';
import { SelectIdealComponent } from 'src/app/components/Ideals/select-ideal/select-ideal.component';
import { Ideals } from 'src/app/Models/idels-model';
import { ideals } from 'src/app/data/ideals';
import { flaws } from 'src/app/data/flaws';
import { FormBuilder, FormControl, FormArray } from '@angular/forms';
import { createCharactersForm } from './characters-form-factory';
import { ReactiveFormsModule } from '@angular/forms';
import { allDescriptions } from './form-descriptions.date';
import { IdealSectionComponent } from 'src/app/components/Ideals/ideal-section/ideal-section.component';
import { DeleteButtonComponent } from 'src/app/components/Shared/Buttons/delete-button/delete-button.component';
import { ToastController } from '@ionic/angular/standalone';
import { SelectRolesComponent } from 'src/app/components/Roles/select-roles/select-roles.component';
import { Role } from 'src/app/Models/role-models';
import { allRoles } from 'src/app/data/roles';
import { ViewportScroller } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';
import { AbilitiesRoleComponent } from './abilities-role/abilities-role.component';
import { InventoryComponent } from './inventory/inventory.component';



@Component({
  selector: 'app-characters-form',
  templateUrl: './characters-form.component.html',
  styleUrls: ['./characters-form.component.scss'],
  imports: [IonLabel, IonSegment, IonSegmentButton, IonSegmentContent,
    IonSegmentView, SelectIdealComponent, IonInput, IonList, IdealSectionComponent,
    IonItem, IonRadioGroup, IonRadio,
    IonTextarea, IonTitle, IonButton, ReactiveFormsModule, DeleteButtonComponent,
    SelectRolesComponent,AbilitiesRoleComponent,InventoryComponent]
})
export class CharactersFormComponent  {

  constructor() { }
  @Input() content!: IonContent
  ideals: Ideals[] = ideals;
  flaws: Ideals[] = flaws;
  formBuilder:FormBuilder = new FormBuilder()
  isOpenSelectIdeal: boolean = false;
  isOpenSelectFlaw: boolean = false;
  toastController: ToastController = inject(ToastController);
  characterForm = createCharactersForm(this.formBuilder)
  viewportScroller = inject(ViewportScroller);

  allDescriptions = allDescriptions;
  formSteps = ['Описание', 'Роль','Навыки','Инвентарь']
  selectedFormStep = this.formSteps[0]
  roles: Role[] = allRoles;
  get idealsArray(){
    return this.characterForm.get('ideals')?.value as Ideals[] || [];
  }
  get flawsArray(){
    return this.characterForm.get('flaws')?.value as Ideals[] || [];
  }
  get inventoryItems(){
    return this.characterForm.get('inventory') as FormArray;
  }
  get selectedRole(){
    return this.characterForm.get('role')?.value as Role;
  }

  showIdealTost(flaw:boolean = false){
    this.toastController.create({
      message: flaw ? 'Недостаток уже выбран' : 'Идеал уже выбран',
      duration: 2000,
      color: 'warning'
    }).then(toast => toast.present())
  }

  navigateStep(next:boolean = true){
    let currentStepIndex = this.formSteps.findIndex((step)=> step == this.selectedFormStep)
    if(next && this.formSteps.length > currentStepIndex + 1){
      this.selectedFormStep = this.formSteps[currentStepIndex + 1]
    }
    else if(!next && this.formSteps.length < currentStepIndex - 1){
      this.selectedFormStep = this.formSteps[currentStepIndex - 1]
    }
    this.content.scrollToTop()
  }
  selectRole(role: Role){
    this.characterForm.get('role')?.setValue(JSON.parse(JSON.stringify(role)))
  }

  selectStep(step:any){
    this.selectedFormStep = step.detail.value
  }

  selectIdeal(ideal: Ideals){
    let ideals = this.characterForm.get('ideals') as FormArray;
    if(ideals.value.find((i: Ideals) => i.name === ideal.name)){
      this.showIdealTost(false);
      return;
    }else{
      ideals.push(new FormControl(ideal))
      this.isOpenSelectIdeal = false;
    }
  }
  selectFlaw(flaw: Ideals){
    let flaws = this.characterForm.get('flaws') as FormArray;
    if(flaws.value.find((f: Ideals) => f.name === flaw.name)){
      this.showIdealTost(true);
      return;
    }else{
      flaws.push(new FormControl(flaw))
      this.isOpenSelectFlaw = false;
    }
  }
  deleteIdeal(ideal: Ideals){
    let ideals = this.characterForm.get('ideals') as FormArray;
    ideals.removeAt(ideals.value.findIndex((i: Ideals) => i.name === ideal.name))
  }
  deleteFlaw(flaw: Ideals){
    let flaws = this.characterForm.get('flaws') as FormArray;
    flaws.removeAt(flaws.value.findIndex((f: Ideals) => f.name === flaw.name))
  }
  ngOnInit(){
  }

};
