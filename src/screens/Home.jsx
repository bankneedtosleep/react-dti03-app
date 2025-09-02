import NavBar from "./../components/NavBar.jsx"
import Footer from "./../components/Footer.jsx"
function Home(){
    return(
        <div>
            <NavBar />
            {/* <h1 style="text-alighn:cent; color:blue"> */}
            <h1 style={{textAlign: "center",color: "blue"}}>Home Page</h1>
            <hr />
            <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. A officia qui perspiciatis sapiente alias porro numquam optio vero minima! Sapiente aut optio quod nisi iste? Consectetur, assumenda. Non, unde aliquid.
            </p>
            <Footer />
        </div>
    )
}
export default Home