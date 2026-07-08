async function signUp(event) {
  event.preventDefault();

  const fullName = document.querySelector("#full-name").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  console.log('fullName: ', fullName)
  const response = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      // emailRedirectTo: `${window.location.origin}/pages/profile.html.html`,
      data: {
        name: fullName,
      },
    },
  });
  console.log('response: ', response)


  // if (error) {
  //   alert(error.message);
  // } else {
  //   alert("Signup successful!");
  // }
}
