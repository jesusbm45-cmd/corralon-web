// carga los datos como en el navegador y resume
const fs=require('fs'),vm=require('vm');
const W={};W.window=W;W.document={documentElement:{classList:{add(){},contains(){return false}}},querySelectorAll(){return[]},querySelector(){return null},addEventListener(){},body:null};W.location={search:'',hash:''};W.localStorage={getItem(){return null},setItem(){}};W.setInterval=()=>0;W.addEventListener=()=>{};
vm.createContext(W);
for(const f of ['vigencia','navidad','black-coco-productos','mostrador-productos','completo-productos','fichas','catalogo']) vm.runInContext(fs.readFileSync('assets/js/'+f+'.js','utf8'),W,{filename:f});
module.exports=W;
