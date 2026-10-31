export const clips = {
 P1: {duration:24, beats:[
 [0,2,'Pick a month. Right to keep, left to delete.','Swipe review'],
 [2,5,'Pick a month.','October'],
 [5,10,'Swipe right to keep.','KEEP →'],
 [10,15,'Swipe left to queue for deletion.','← QUEUE'],
 [15,20,'Nothing deletes until you tap delete. Then iOS asks you to confirm.','Review → Delete → iOS confirmation'],
 [20,24,'Free and open source. Sideload Photo Cleanup.','GitHub • AltStore • SideStore']
 ]},
 P5: {duration:28, beats:[
 [0,2,'Do these three things before you mass-delete photos.','Before you delete'],
 [2,8,'Deleted photos stay in Recently Deleted for thirty days. Emptying it is permanent.','Photos → Utilities → Recently Deleted'],
 [8,14,'With iCloud Photos on, deleting here also deletes from iCloud and your other devices.','iCloud Photos: deletion syncs'],
 [14,20,'Back up first. Keep, favorites, hidden photos and protected albums stay out of deletion.','Protect what matters'],
 [20,25,'Delete in batches. A few thousand items at most.','Start with an older cutoff'],
 [25,28,'Save this. Free, open source. Sideload Photo Cleanup.','GitHub • AltStore • SideStore']
 ]}
} satisfies Record<string,{duration:number;beats:[number,number,string,string][]}>;
