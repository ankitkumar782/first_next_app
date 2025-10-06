export default async function Blogs(){

  const response=await hitapi()

    return<>

        <h1>{JSON.stringify(response)}</h1>
    </>
}
 

  async function hitapi() {
      const response =await fetch('https://jsonplaceholder.typicode.com/todos/1')
        const data=await response.json()
      return data

    }