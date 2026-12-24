module.exports=async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'})}
 try{
  const {provider='openai',model,prompt,existingHtml='',apiKey='',endpoint='',image=''}=req.body||{};
  if(!prompt)return res.status(400).json({error:'Prompt manquant'});
  const map={
   openai:{key:process.env.OPENAI_API_KEY,base:'https://api.openai.com/v1/chat/completions',model:'gpt-4o-mini'},
   openrouter:{key:process.env.OPENROUTER_API_KEY,base:'https://openrouter.ai/api/v1/chat/completions',model:'openai/gpt-4o-mini'},
   groq:{key:process.env.GROQ_API_KEY,base:'https://api.groq.com/openai/v1/chat/completions',model:'llama-3.3-70b-versatile'},
   mistral:{key:process.env.MISTRAL_API_KEY,base:'https://api.mistral.ai/v1/chat/completions',model:'mistral-large-latest'},
   anthropic:{key:process.env.ANTHROPIC_API_KEY,base:'https://api.anthropic.com/v1/messages',model:'claude-3-5-sonnet-latest'},
   gemini:{key:process.env.GOOGLE_API_KEY,base:'https://generativelanguage.googleapis.com/v1beta/models/',model:'gemini-2.0-flash'}
  };
  const p=provider==='custom'?{key:null,base:endpoint,model:model||''}:map[provider];
  if(!p)return res.status(400).json({error:'Fournisseur non pris en charge'});
  if(provider==='custom'&&!endpoint)return res.status(400).json({error:'Endpoint personnalisé manquant'});
  const key=apiKey||p.key;if(!key)return res.status(400).json({error:'Clé API absente. Ajoute une clé fournisseur dans Paramètres ou configure un secret serveur.'});
  const chosen=model||p.model;
  const system='You are a senior product designer, visual art director and frontend engineer. Return only one complete, self-contained, accessible, responsive HTML document with inline CSS and vanilla JavaScript. No markdown fences. Produce a high-quality visual design, not a generic wireframe. Use a distinctive visual system, realistic content, strong typography, polished spacing, detailed sections and working interactions. Ensure the design works on mobile and desktop. Do not claim real integrations, authentication, payment or cloud persistence unless implemented.';
  const userText=(existingHtml?'CURRENT HTML TO REFINE:\n'+existingHtml+'\n\n':'')+'DESIGN BRIEF:\n'+prompt;
  const img=image.match(/^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/=]+)$/);
  if(image&&!img)return res.status(400).json({error:'Format de référence non pris en charge.'});
  let url,headers,body;
  if(provider==='anthropic'){
   url=endpoint||p.base;headers={'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01'};
   const content=[{type:'text',text:userText}];
   if(img)content.push({type:'image',source:{type:'base64',media_type:img[1],data:img[2]}});
   body={model:chosen,max_tokens:12000,system,messages:[{role:'user',content}]};
  }else if(provider==='gemini'){
   url=endpoint||p.base+encodeURIComponent(chosen)+':generateContent?key='+encodeURIComponent(key);headers={'content-type':'application/json'};
   const parts=[{text:userText}];if(img)parts.push({inline_data:{mime_type:img[1],data:img[2]}});
   body={systemInstruction:{parts:[{text:system}]},contents:[{parts}],generationConfig:{temperature:.65,maxOutputTokens:12000}};
  }else{
   url=endpoint||p.base;headers={'content-type':'application/json',authorization:'Bearer '+key};
   const content=img?[{type:'text',text:userText},{type:'image_url',image_url:{url:image,detail:'high'}}]:userText;
   body={model:chosen,temperature:.65,messages:[{role:'system',content:system},{role:'user',content}]};
  }
  const upstream=await fetch(url,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(90000)});
  const raw=await upstream.text();
  if(!upstream.ok)return res.status(upstream.status).json({error:'Erreur fournisseur IA : '+raw.slice(0,600)});
  const data=JSON.parse(raw);
  let html=provider==='anthropic'?(data.content||[]).map(x=>x.text||'').join(''):provider==='gemini'?data.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join(''):data.choices?.[0]?.message?.content||'';
  html=html.replace(/^\s*```(?:html)?\s*/i,'').replace(/\s*```\s*$/,'').trim();
  if(!/<html[\s>]/i.test(html)&&!/<!doctype/i.test(html))return res.status(502).json({error:'La réponse du modèle ne contient pas un document HTML complet.'});
  return res.status(200).json({html,provider,model:chosen,imageReferenceUsed:!!img});
 }catch(e){return res.status(500).json({error:e.message||'Erreur interne'})}
};