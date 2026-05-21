'use client'; 

import { useEffect, useRef, useState } from "react";
import { IoIosCheckbox, IoIosCloseCircleOutline } from "react-icons/io";
import { MdCloudUpload } from "react-icons/md";
import styles from "./styles.module.css";

const ModelUploader = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
            setIsMounted(true);
            return () => setIsMounted(false);
    }, []);

    const handleClick = () => {inputRef.current?.click();};

    const handleCloseFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFileName('');
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    }

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!isMounted) return;
        setFileName(file.name);
    };

    return (
        <>
            <span>Envie seu modelo 3D <strong>(.gltf, .glb, .usdz, .fbx, .obj)</strong></span>
            <button className={styles.uploadButton} type="button" onClick={handleClick}>
                {fileName ?
                <>
                    <IoIosCheckbox size={30} color="green"/>
                    {fileName}
                    <IoIosCloseCircleOutline className={styles.closeFileButton} size={25} color="gray" onClick={handleCloseFile} />
                </> : <MdCloudUpload size={70} color="#38b6ff" />
                }
            </button>
            <input
                ref={inputRef}
                type="file"
                accept=".gltf,.glb,.usdz,.fbx,.obj"
                onChange={handleChange}
                style={{ display: 'none' }}
            />
            {fileName &&
            <button className={styles.renderButton} type="button">
                Renderizar Modelo 3D
            </button>}
        </>
    );
};

export default ModelUploader;