import { Component, OnInit } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { Input } from '@angular/core';
import { IonInput } from '@ionic/angular/standalone';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss'],
  imports: [IonInput, ReactiveFormsModule]
})
export class InventoryComponent  implements OnInit {

  constructor() { }

 @Input() inventoryItems!: FormArray
  get inventoryItemsArray(){
    return this.inventoryItems.controls as FormGroup[]
  }
  ngOnInit() {}

}
