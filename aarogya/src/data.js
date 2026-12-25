// id, name, short name for the label, sample price, tubes, fasting, report time, group, everyday words
const R=(id,n,s,p,t,f,h,g,w)=>({id,n,s,p,t,f,h,g,w});
export const TESTS=[
R('full','Full body check','Full body',1499,'LGYU',1,'24 hours','Everyday','full body checkup health annual master package tired tiredness weakness everything'),
R('cbc','Full blood count (CBC)','CBC',349,'L',0,'6 hours','Everyday','cbc blood count haemoglobin hemoglobin hb anaemia anemia platelets infection fever dengue tired tiredness weakness bruising'),
R('a1c','HbA1c, 3-month sugar','HbA1c',449,'L',0,'12 hours','Sugar','hba1c sugar diabetes diabetic prediabetes thirst average glucose'),
R('fbs','Fasting sugar','Sugar F',99,'Y',1,'6 hours','Sugar','fasting blood sugar glucose diabetes fbs thirst'),
R('lipid','Cholesterol (lipid profile)','Lipids',599,'G',1,'12 hours','Heart','cholesterol lipid heart triglycerides ldl hdl bp'),
R('tsh','Thyroid (T3, T4, TSH)','Thyroid',499,'G',0,'12 hours','Everyday','thyroid tsh t3 t4 hair fall hairfall weight gain loss tired tiredness periods cold'),
R('lft','Liver function','Liver',599,'G',0,'12 hours','Organs','liver lft jaundice alcohol bilirubin sgpt sgot'),
R('kft','Kidney function','Kidney',599,'G',0,'12 hours','Organs','kidney kft rft creatinine urea uric acid gout swelling bp'),
R('urine','Urine routine','Urine',149,'U',0,'6 hours','Organs','urine uti burning infection kidney pregnancy'),
R('vitd','Vitamin D','Vit D',899,'G',0,'24 hours','Vitamins','vitamin d bone pain back pain body ache tired tiredness sunlight'),
R('b12','Vitamin B12','B12',799,'G',0,'24 hours','Vitamins','vitamin b12 tingling numbness tired tiredness vegetarian hair fall hairfall memory'),
R('iron','Iron studies','Iron',699,'G',0,'24 hours','Vitamins','iron ferritin anaemia anemia hair fall hairfall tired tiredness pale'),
R('crp','CRP, inflammation','CRP',449,'G',0,'12 hours','Fever','crp inflammation infection fever swelling'),
R('dengue','Dengue (NS1, IgG, IgM)','Dengue',799,'R',0,'6 hours','Fever','dengue fever platelets mosquito body ache rash'),
R('malaria','Malaria smear','Malaria',249,'L',0,'6 hours','Fever','malaria fever chills shivering mosquito'),
R('typhoid','Typhoid (Widal)','Typhoid',249,'R',0,'12 hours','Fever','typhoid widal fever stomach'),
R('ige','Allergy (total IgE)','IgE',599,'R',0,'24 hours','Everyday','allergy ige sneezing itching rash dust asthma cold'),
R('pt','PT and INR','PT INR',349,'B',0,'6 hours','Heart','pt inr clotting blood thinner warfarin bleeding surgery'),
R('ddimer','D-dimer','D-dimer',1199,'B',0,'6 hours','Heart','d dimer clot leg swelling breathless'),
R('brca','Inherited cancer risk (BRCA1, BRCA2)','BRCA',14999,'L',0,'3 weeks','Genetic','brca cancer breast ovarian family genetic gene dna'),
R('carrier','Carrier screening for couples','Carrier',9999,'L',0,'3 weeks','Genetic','carrier couple pregnancy planning baby genetic gene dna'),
R('thal','Thalassaemia (Hb electrophoresis)','Thal',999,'L',0,'2 days','Genetic','thalassaemia thalassemia couple pregnancy marriage genetic anaemia'),
R('karyo','Chromosome study (karyotype)','Karyo',2999,'H',0,'2 weeks','Genetic','karyotype chromosome miscarriage genetic gene')];
export const BY=Object.fromEntries(TESTS.map(t=>[t.id,t]));export const GROUPS=['All','Everyday','Sugar','Heart','Organs','Vitamins','Fever','Genetic'];
export const CELLS={r:['Red cells','They carry oxygen. When there are too few, you can feel tired and out of breath.','45 to 55 lakh','in men, 38 to 48 lakh in women, per microlitre'],w:['White cells','They fight infection. The count often climbs when your body is dealing with one.','4,000 to 11,000','per microlitre in most adults'],p:['Platelets','They help a cut stop bleeding. Doctors keep a close eye on them in dengue.','1.5 to 4.5 lakh','per microlitre in most adults']};
export const REP=[{k:'Haemoglobin',v:'10.9',u:'g/dL',lo:7,hi:18,z:[[7,12,'Low'],[12,15.5,'Usual range'],[15.5,18,'High']],at:10.9,s:'Low',e:'Your haemoglobin is lower than usual for a woman. That can make you feel tired. Low iron is a common reason, so ask your doctor about iron studies.',h:'आपका हीमोग्लोबिन सामान्य से कम है। इससे थकान हो सकती है। अक्सर वजह आयरन की कमी होती है, इसलिए डॉक्टर से आयरन की जाँच के बारे में पूछें।'},
{k:'HbA1c',v:'5.9',u:'%',lo:4,hi:9,z:[[4,5.7,'Usual range'],[5.7,6.5,'Prediabetes'],[6.5,9,'Diabetes range']],at:5.9,s:'A little high',e:'Your average sugar over three months is a little high. It is in the prediabetes range, which food, walking and sleep can often bring down. Show it to your doctor.',h:'पिछले तीन महीनों की औसत शुगर थोड़ी ज़्यादा है। यह प्रीडायबिटीज़ की सीमा में है। खान-पान, पैदल चलने और नींद से यह अक्सर कम हो सकती है। डॉक्टर को ज़रूर दिखाएँ।'},
{k:'Vitamin D',v:'34',u:'ng/mL',lo:0,hi:80,z:[[0,20,'Low'],[20,30,'Borderline'],[30,80,'Enough']],at:34,s:'Enough',e:'You have enough vitamin D. Nothing to fix here. Keep getting some sunlight.',h:'आपके शरीर में विटामिन डी पर्याप्त है। चिंता की कोई बात नहीं है। थोड़ी धूप लेते रहें।'}];
