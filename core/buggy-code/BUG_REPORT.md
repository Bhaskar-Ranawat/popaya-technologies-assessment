# Bug Report

## Bug 1 : Incorrect Port in Startup Log -- Line 167

1. Issue: The server is configured to listen on port 3000, but the startup log message incorrectly indicates that it is running on port 5000

2. Expected behaviour: "Server is running on port 3000"

3. Impact: This can cause confusion during development and debugging, as the reported port does not match the actual listening port

4. Fix: changed the 5000 to 3000, better change is

```js
console.log(`The server is up at \n http://localhost:${port}`);
```

## Bug 2: GET /users endpoint returned ReferenceError -- Line 21

1. Issue: userList variable was undefined
2. Fix: users array returned directly

## Bug 3: GET /users/:id endpoint User lookup fails due to strict type mismatch -- Line 26

1. Issue: API uses Array.find() with strict equality (===) to match user IDs, but req.params.id is string while stored IDs are numbers. This causes valid lookups to fail
2. Impact:
   - Valid users cannot be fetched
   - Can break frontend or API consumers
3. Fix:
   - Type change id to become a number

```js
const user = users.find((u) => u.id === Number(id));
```

- Or use loose equality (==)

## Enhancement for Bug 3 --> Missing response handling when user is not found

1. Issue: The API does not handle cases where a user is not found. When users.find() returns undefined, the response body is empty instead of returning a proper HTTP error response.
2. Fix:
   - Should handle the user not found case

   ```js
   if (!user) {
     return res.status(404).json({ success: false, message: "user not found" });
   }
   ```

## Enhancement for Bug 3 --> Missing Input Validation

1. Issue: No validation is done for id parameter in this case
2. Fix:
   - Vlaidation for IDs

   ```js
   if(isNaN(id)){
   reutrn res.status(400).json({success:false, message: "Invalid user id})
   }
   ```

   - Other validations should be in place for other inputs, you can use joi, express-validator, zod

## Bug 4: getUserById function never returns anything -- Line 41

1. Issue: The function never returns anything and was created but never used
2. Fix:
   ```js
   function getUserById(id) {
     const user = users.find((u) => u.id === id);
     return user;
   }
   ```

## Bug 5: GET /notes/count endpoint typo error -- 47

1. Issue: There is a typo error in the notes.lenght
   ```js
   const total = notes.""lenght"";
   ```
2. Fix: Correct word is notes.length
   ```js
   const total = notes.length;
   ```

## Bug 6: GET /external-data endpoint -> function fetchExternalData() is not defined anywhere -- Line 53

1. Issue: Function is undefined
2. Impact:
   - this will break the server as soon as the api is hit

## Bug 7: GET /notes endpoint -> Using assignment operator (=) instead of comparison operator (=== or ==) in the if statement -- Line 59

1. Issue: The if block's conditional statement is using assignment operator (=) instead of comparison operator (== or ===)
   ```js
   if ((notes = [])) {
     console.log("No notes found");
   }
   ```
2. Impact:
   - This will assign a new empty array to notes and overwrite any existing data
   - The expression evaluates to the assigned value ([]), which is truthy in JS
   - So the if block always execute, loggin "No notes found" even whern notes exist
   - Losing all existing notes because they are overwritten with ([])

3. Fix: Use comparison operator instead of assignment operator
   ```js
   if (notes == []) {
     console.log("No notes found");
   }
   OR;
   if (notes === []) {
     console.log("No notes found");
   }
   ```

## Bug 8: function generateNoteId () -> Storing the function, not the result -- Line 74

1. Issue:
   - By just writing the function name and no paranthesis, we are saving the function reference not the returned value of the function.
   -

   ```js
   function generateNoteId() {
     return Math.random() * 1000;
   }
   const newId = generateNoteId; --> This is saving by reference of the function
   ```

2. Fix: Use the paranthesis while calling the function
   ```js
   function generateNoteId() {
     return Math.random() * 1000;
   }
   const newId = generateNoteId(); --> This is storing the result of the function into variable newId
   ```

## Bug 9: POST /notes endpoint -> returns the same id for every new note when newId is defined globally -- Line 71

1. Issue: When this variable is declared outside of the API, it take the context as global and thus the value of this Note Id remains same every time a new note is added until the server restarts. OR In simple word, every new note gets the same newId value because newId is computed once in global scope instead of per request.
2. Expected behavior: Each POST /notes request should generate a new unique id.
3. Cause: newId is defined outside the route handler, so it is shared across requests.
4. Fix: Generate the id inside the route handler:

```js
app.post("/notes", (req, res) => {
  const newId = generateNoteId();
});
```

## POST /notes endpoint -> Enhancement for validation -- Line 76

1. Issue: The validation used is checking if the Title and the Content is available, both or not, this logic would allow new notes with either the title or the content missing because the logic checks the miss if only both the fields are missing.
2. Fix:
   ```js
   if (!title || !content){
      <!-- This will check wether any of the fields are missing -->
      <!-- A new note missing either the title or content is of no use -->
   }
   ```

## Bug 10: DELETE /notes/:id -- Line 92

1. Issue: Same issue as BUG 3
2. Fix: Type change
   ```js
   const id = Number(req.params.id);
   <!-- This will change the typeof id to Number from String -->
   <!-- Then the strict equality will work fine -->
   ```

## Bug 11: DELETE /notes/:id --> Allows deletion without ownership check and can delete the wrong note when id is missing -- Line 95

1. Issue:
   - No ownership check
   - Delete wrong note when id is missing (Edge case)
2. Impact:
   - Any user can delete note that was produced by anyone else, need to check the ownership before allowing the deleting capabilty (Role based access control)
   - User can still delete 1 note even when they do not know any correct note id, when the findIndex returns -1, the API would allow the user to delete the last item in the array accidentally, which should not be allowed at any cost.
3. Fix:
   - Check the nodeIndex === -1 edge case and return immediately if such a case is found
   - note.userId should be compared with the current user's id before calling splice

   ```js
   const id = Number(req.params.id); // this is the note's id
   const userId = Number(req.body.id); //this is the user's id --> this should come from the auth middleware
   ```

   - I am fetching the user id from the body because to mock this api i configure the body from postman to send this user id but this should come from the auth middleware only after varification of the user

   ```js
   const noteIndex = notes.findIndex((n) => n.id === id && n.userId === userId);
   if (noteIndex === -1) {
     return res.status(404).json({ success: false, message: "Note not found" });
   }
   notes.splice(noteIndex, 1);
   ```

   - Here compare the note id and user id as well in the findIndex method block, if not found, handle the edge case and return

## Bug 12: PUT /users/:id --> Undefined variable "username" assigned to "name" key of user item from users array. -- Line 105

1. Issue: Maybe a typo error
   ```js
   user.name = username(undefined);
   ```
2. Fix:
   ```js
   const user.name = name
   ```

## Bug 13: GET /user-notes/:userId endpoint --> Assignment operator used instead of comparison operator, need to handle 2 edge cases too -- Line 115

1. Issue:
   - Assignment operator used instead of comparison operator
   - Edge case 1: if the user id is not a valid number (isNaN)
   - Edge case 2: if no user notes are found
2. Fix:
   - Assignment operator changed to comparison operator

   ```js
   const userNotes = notes.filter((n) => n.userId === userId);
   ```

   - Edge case 1:

   ```js
   if (isNaN(userId)) {
     return res
       .status(400)
       .json({ success: false, message: "Invalid user id" });
   }
   ```

   - Edge case 2:

   ```js
   if (userNotes.length === 0) {
     return res
       .status(404)
       .json({ success: false, message: "Notes not found for the user" });
   }
   ```

## Bug 14: Authentication bypass in POST /login endpoint due to incorrect boolean operator -- Line 136

1. Description: The logic check uses || instead of &&, so a user can log in if either the email matches or the password matches. That makes the authentication logic insecure and allows unathorized access with partial credentials. The login process logic check only if the email or the password matches, so can be easily bypassed if any one information is known, this is not ideal in any case, also hardcoded email and password, not the best practice in production

![alt text](image.png)

2. Issue: Login succeeds when either the email matches admin@test.com or the password matches 123456. This means an attacker could potentially authenticate using only one correct field
3. Fix:
   ```js
   if (email === "admin@test.com && password === "123456")
   ```
   ![alt text](image-2.png)
   ![alt text](image-1.png)

## Bug 15: GET /profile/:id endpoint Uses filter() but treats the result as a single object -- Line 144

1. Impact: res.send(user.name) return undefined, and the route may fail to return the expected profiel name

2. Fix:
   - User find() for a single user lookup

   ```js
   const user = user.find((u) => u.id === id);
   res.send(user.name);
   ```

   - Access user[0] if filter is intentionally used

   ```js
   const user = user.filter((u))=> u.id === id)
   res.send(user[0]?.name)
   ```

   - also handle edge case
     the if condition is redundant but i am writing this based on when the dev choose either find or the filter approach

   ```js
   if (!user || user.length === 0) {
     return res.send(404).json({ success: false, message: "User not found" });
   }
   ```

   - edge case for checking the id is a valid number or not

   ```js
   if (isNaN(id)) {
     return res.status(400).json({ success: false, message: "Invalid number" });
   }
   ```

## Bug 16: POST /sum --> Returns concatenated values when numeric inputs are recieved as strings -- Line 158

![alt text](image-3.png)

1. Fix: Convert the type at the very begining

```js
const a = Number(req.body.a);
const b = Number(req.body.b);
```
