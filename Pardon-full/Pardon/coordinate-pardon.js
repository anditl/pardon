// Adapter connecting Pardon to the independent coordinator.
(function(Pardon,Coordinator){
  const explain=Pardon.prototype.explain,describe=Pardon.prototype.describe;
  const coordinator=new Coordinator({verify:(f,c)=>
    typeof f.message==='string'&&f.message.length>0&&
    (!f.move||c.position.moves().includes(f.move))});
  coordinator.register('pardon-coach',c=>{
    const message=c.kind==='explain'
      ?explain.call(c.position,...c.args):describe.call(c.position,...c.args);
    return {topic:c.kind,message,move:c.args[0],priority:10};
  });
  Pardon.prototype.explain=function(...args){
    const result=coordinator.analyze({kind:'explain',position:this,args});
    return result.primary?result.primary.message:explain.apply(this,args);
  };
  Pardon.prototype.describe=function(...args){
    const result=coordinator.analyze({kind:'describe',position:this,args});
    return result.primary?result.primary.message:describe.apply(this,args);
  };
  Pardon.coordinator=coordinator;
})(Pardon,ChessCoordinator);
