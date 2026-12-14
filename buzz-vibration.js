// Hardware vibration is best effort; an accepted request is not physical confirmation.
export const BUZZ_PATTERN=Object.freeze([300,90,300,90,450]);
export function requestVibration(nav,doc,enabled=true){
 if(!enabled)return 'disabled';
 if(typeof nav.vibrate!=='function')return 'unsupported';
 if(doc.hidden)return 'hidden';
 if(nav.userActivation?.hasBeenActive===false)return 'activation';
 try{return nav.vibrate([...BUZZ_PATTERN])?'requested':'rejected'}catch{return 'rejected'}
}
