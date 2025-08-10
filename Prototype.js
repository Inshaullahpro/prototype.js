// let myName = "Hitesh   ";
// let mychannel = "chai   ";
// console.log(myName.truelength);


let myHeros = ["Ironman", "Spiderman", "Hulk", "Thor"];

let heroPower = {
    thor: "hammar",
    spiderman: "sling",

    getSpiderpower: function(){
        console.log(`Spiderman's power is ${this.spiderman}`);
        

    }
}
Object.prototype.hitesh = function(){
    console.log(`Hitesh is present in all object`);
    Array.prototype.heyHitesh = function(){
        console.log(`Hitesh says hello`);
        
    }
    
}

// heroPower.hitesh()
myHeros.hitesh()
// myHeros.heyhitesh()
// heroPower.heyHitesh()

//  inheritance

const User =  {
    name: "chai",
    // email: chaigoogle.com,


}

const Teacher = {
    makeVideo: true,
}

const TeachingSupport = {
    isAvailable: false,
}

const TASsupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntex

Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "ChaiAurCode  ";
String.prototype.trueLenght = function(){
    console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log(`True lenght is: ${this.trim().length}`);
     
    
}
anotherUsername.trueLenght()
"Hitesh".trueLenght()
"iceTea".trueLenght()