const router = require('express').Router(); const auth = require('../middleware/auth'); const {HealthProfile} = require('../models');
router.use(auth);
router.get('/', async(req,res,next)=>{try{const profile=await HealthProfile.findOne({where:{userId:req.user.id}}); if(!profile)return res.status(404).json({error:'Health profile not found'}); res.json({profile});}catch(e){next(e);}});
router.put('/', async(req,res,next)=>{try{const allowed=['ibsType','symptoms','suspectedTriggers','dietaryPreference','routine','notes']; const values={}; for(const k of allowed)if(req.body[k]!==undefined)values[k]=req.body[k]; const [profile,created]=await HealthProfile.findOrCreate({where:{userId:req.user.id},defaults:{userId:req.user.id,...values}}); if(!created)await profile.update(values); res.status(created?201:200).json({message:created?'Health profile created':'Health profile updated',profile});}catch(e){next(e);}});
router.delete('/', async(req,res,next)=>{try{const n=await HealthProfile.destroy({where:{userId:req.user.id}}); if(!n)return res.status(404).json({error:'Health profile not found'}); res.json({message:'Health profile deleted'});}catch(e){next(e);}});
module.exports=router;
