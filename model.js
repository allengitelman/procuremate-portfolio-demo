/* Standalone synthetic portfolio demo. No company code, APIs, or real data. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.InventoryDemo = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const initial = [
    { id:'gloves', name:'Nitrile gloves', unit:'boxes', count:8, min:4, short:'GLV', color:'#daede6' },
    { id:'gauze', name:'Sterile gauze', unit:'packs', count:12, min:6, short:'GZE', color:'#dce9f2' },
    { id:'masks', name:'Procedure masks', unit:'boxes', count:5, min:5, short:'MSK', color:'#f2e4ce' }
  ];
  const events = [
    { id:'event-a', label:'One box removed', item:'gloves', delta:-1, confidence:'High', guidance:'A visible reach and removal. Confirm the item and direction before applying.' },
    { id:'event-b', label:'One pack returned', item:'gauze', delta:1, confidence:'High', guidance:'A visible return. Confirm the item and direction before applying.' },
    { id:'event-c', label:'Ambiguous shelf movement', item:'masks', delta:-1, confidence:'Needs review', guidance:'The object is partly obscured. Correct the proposed item or reject the event.' }
  ];
  const makeState = () => ({items:initial.map(x=>({...x})),ledger:[],pending:null,processed:[],notice:'Choose a sample event to begin.'});
  function stage(state, id){
    const event=events.find(e=>e.id===id);
    if(!event) return {...state,notice:'Unknown event.'};
    if(state.processed.includes(id)) return {...state,notice:'Already processed. Inventory is unchanged.'};
    if(state.pending) return {...state,notice:'Finish or dismiss the pending event first.'};
    return {...state,pending:{...event},notice:'A simulated suggestion is ready for review.'};
  }
  function resolve(state, action, itemId, delta){
    const e=state.pending;
    if(!e || state.processed.includes(e.id)) return {...state,notice:'No unprocessed event to resolve.'};
    if(action==='reject') return {...state,pending:null,processed:[...state.processed,e.id],ledger:[{id:e.id,name:'Rejected suggestion',delta:0,status:'Rejected'},...state.ledger],notice:'Suggestion rejected. Inventory stayed the same.'};
    const item=state.items.find(x=>x.id===itemId);
    if(action!=='approve' || !item || ![-1,1].includes(delta) || item.count+delta<0) return {...state,notice:'Invalid correction. Count not changed.'};
    return {...state,pending:null,processed:[...state.processed,e.id],items:state.items.map(x=>x.id===itemId?{...x,count:x.count+delta}:x),ledger:[{id:e.id,name:item.name,delta,status:'Approved'},...state.ledger],notice:'Reviewed change applied. One ledger entry recorded.'};
  }
  return {initial,events,makeState,stage,resolve};
});
