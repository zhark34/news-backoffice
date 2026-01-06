import HomePageAdmin from "./components/HomePageAdmin"
import HomePageEditor from "./components/HomePageEditor"
import HomePageJournalist from "./components/HomePageJournalist"

export default function HomePage () {

    const role = localStorage.getItem('role')
    
    const renderContent = () => {
    switch (role) {
      case 'admin':
        return <HomePageAdmin/>;
      case 'editor':
        return <HomePageEditor/>;
      default:
        return <HomePageJournalist/>;
    }
  };

    return(
        <div>
            {renderContent()}
        </div>
    )

}