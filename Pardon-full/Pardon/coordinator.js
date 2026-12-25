// Independent synchronous coordination library. Providers supply findings.
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else root.ChessCoordinator=factory();
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  class Coordinator {
    constructor({verify=()=>true}={}){this.verify=verify;this.providers=new Map();}
    register(name,analyze){
      if(typeof analyze!=='function')throw new TypeError('Provider must be a function');
      this.providers.set(name,analyze);return this;
    }
    analyze(context){
      const findings=[],errors=[];
      for(const [source,provider] of this.providers){
        try{
          const result=provider(context);
          for(const finding of (Array.isArray(result)?result:[result])){
            if(!finding||typeof finding.message!=='string'||!this.verify(finding,context))continue;
            findings.push({...finding,source});
          }
        }catch(error){errors.push({source,message:String(error.message||error)});}
      }
      const priority=f=>Number.isFinite(f.priority)?f.priority:0;
      findings.sort((a,b)=>priority(b)-priority(a));
      const seen=new Set(),ranked=findings.filter(f=>{
        const key=f.topic||f.message;if(seen.has(key))return false;seen.add(key);return true;
      });
      return {primary:ranked[0]||null,findings:ranked,errors};
    }
  }
  return Coordinator;
});
