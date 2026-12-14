// One independent outgoing audio track per peer. Never transmit the original mic.
export class VoiceRoute {
  constructor(){this.private=false;this.targets=new Set();this.tracks=new Map()}
  allows(id){return !this.private||this.targets.has(id)}
  apply(){for(const [id,t] of this.tracks)if(!this.allows(id)||t._mvLive!==true||t.readyState!=='live')t.enabled=false;for(const [id,t] of this.tracks)if(this.allows(id)&&t._mvLive===true&&t.readyState==='live')t.enabled=true}
  select(id){this.private=true;if(this.targets.has(id))this.targets.delete(id);else this.targets.add(id);this.apply()}
  public(){this.private=false;this.targets.clear();this.apply()}
  prune(valid){let changed=false;for(const id of this.targets)if(!valid.has(id)){this.targets.delete(id);changed=true}if(changed)this.apply();return changed}
  // Stop old clones before attaching replacements, even if replacement fails.
  track(id,source,live){this.drop(id);if(!source)return null;const t=source.clone();t._mvLive=!!live;t.enabled=!!live&&this.allows(id);this.tracks.set(id,t);return t}
  drop(id){const t=this.tracks.get(id);if(t){t.enabled=false;t.stop();this.tracks.delete(id)}}
  silence(){for(const id of [...this.tracks.keys()])this.drop(id)}
  reset(){this.silence();this.private=false;this.targets.clear()}
}
