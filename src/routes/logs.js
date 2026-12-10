const router=require('express').Router(); const auth=require('../middleware/auth'); const {MealLog,SymptomLog,StoolLog}=require('../models'); router.use(auth);
const resources={meals:{model:MealLog,required:['mealType'],allowed:['mealType','foods','portion','notes','loggedAt']},symptoms:{model:SymptomLog,required:['symptom','severity'],allowed:['symptom','severity','notes','loggedAt']},stool:{model:StoolLog,required:['bristolType'],allowed:['bristolType','notes','loggedAt']}};
for(const [path,c] of Object.entries(resources)){
 router.post('/'+path,async(req,res,next)=>{try{for(const k of c.required)if(req.body[k]===undefined||req.body[k]==='')return res.status(400).json({error:k+' is required'});const values={};for(const k of c.allowed)if(req.body[k]!==undefined)values[k]=req.body[k];const record=await c.model.create({...values,userId:req.user.id});res.status(201).json({record});}catch(e){next(e);}});
 router.get('/'+path,async(req,res,next)=>{try{const limit=Math.min(Math.max(parseInt(req.query.limit||'50',10)||50,1),100);const records=await c.model.findAll({where:{userId:req.user.id},order:[['loggedAt','DESC']],limit});res.json({records});}catch(e){next(e);}});
 router.delete('/'+path+'/:id',async(req,res,next)=>{try{const n=await c.model.destroy({where:{id:req.params.id,userId:req.user.id}});if(!n)return res.status(404).json({error:'Log not found'});res.json({message:'Log deleted'});}catch(e){next(e);}});
}
module.exports=router;
