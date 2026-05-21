import ModelUploader from "./ModelUploader";
import styles from "./styles.module.css";



const Index = () => {
    console.log("CSS Modules:", styles); 
    return (
        <div className={styles.model3dUploader}>
            <ModelUploader />
        </div>
    );
};

export default Index;