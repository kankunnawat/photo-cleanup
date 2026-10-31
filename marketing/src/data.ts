export const clips = {
 P1: {duration:12.37, beats:[
 [0,2.953,'Pick a month to clean up.','Pick a month'],
 [2.953,4.804,'Swipe right to keep a photo.','Right to keep'],
 [4.804,7.191,'Swipe left to queue it for deletion.','Left to queue'],
 [7.191,12.37,'Check your choices in the review. Nothing deletes until you confirm.','Review your choices']
 ]},
 P5: {duration:17.55, beats:[
 [0,5.275,'Before you delete, check whether you use iCloud Photos.','Before you delete'],
 [5.275,10.821,'With iCloud Photos on, deleting here also deletes from iCloud and your other devices.','Deletion syncs across devices'],
 [10.821,17.55,'Back up first. Deleted photos stay in Recently Deleted. Emptying it is permanent.','Back up first']
 ]}
} satisfies Record<string,{duration:number;beats:[number,number,string,string][]}>;
