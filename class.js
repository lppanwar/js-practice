class Person{
     
    Carlist=[{name:"mycar0", brand:"haya"}];
//{name:"mycar", brand:"suzuki"}
    carAdd(newCar){
        this.Carlist.push(newCar);
        return newCar;

    }
    updateCar(updatedCar){
       this.Carlist= this.Carlist.map((oldcar)=>{
            if(oldcar.name==updatedCar.carName)
            {
                return updatedCar;
            }
            else{
                return oldcar;
            }
        
        });


        // for (let index = 0; index < this.Carlist.length; index++) {
        //     const element = this.Carlist[index];
        //     if(updatedCar.name==element.name){
        //         this.Carlist[index]=updatedCar;
        //     }
            
        // }
        // return updatedCar;

    }
    getlist(){
        return this.Carlist;
    }
    // fuction 50
deleteCar(carName) { 
    var newarr=[];
     for (let index = 0; index < this.Carlist.length; index++) {
            const element = this.Carlist[index];
            if(carName==element.name){
             
                
            } else {
                newarr.push(element);
            }
          
        }
        this.Carlist=newarr;



   

}

}

var newcar = new Person();
newcar.carAdd({
    name:"myCar1", "brand":"suzuki"
});
newcar.carAdd({
    name:"myCar2", "brand":"xxx"
});
newcar.carAdd({
    name:"myCar3", "brand":"thar"
});
newcar.carAdd({
    name:"myCar4", "brand":"bmw"
});
var list = newcar.getlist();
console.log(list);
// now update 
newcar.updateCar({name:"myCar1", "brand":"hyndai"});
var listAgain = newcar.getlist();
console.log("Updated ", listAgain);

newcar.deleteCar("myCar1");

var listAgain1 = newcar.getlist();
console.log("Deleted ", listAgain1);