export const clips = {
 P1: {duration:24, beats:[
 [0,4,'Pick a month to clean up.','Pick a month'],
 [4,10,'Swipe right to keep a photo.','Right to keep'],
 [10,16,'Swipe left to queue it for deletion.','Left to queue'],
 [16,24,'Check your choices in the review. Nothing deletes until you confirm.','Review your choices']
 ]},
 P5: {duration:26, beats:[
 [0,8,'Before you delete, check whether you use iCloud Photos.','Before you delete'],
 [8,17,'With iCloud Photos on, deleting here also deletes from iCloud and your other devices.','Deletion syncs across devices'],
 [17,26,'Back up first. Deleted photos stay in Recently Deleted. Emptying it is permanent.','Back up first']
 ]}
} satisfies Record<string,{duration:number;beats:[number,number,string,string][]}>;
