import React, { createContext, useContext, useState, type ReactNode } from "react";

interface SiteData {
    SiteData: any,
    setSiteData: any
}

interface SiteDataProps {
    children: ReactNode
}

const Site = createContext<SiteData | undefined>(undefined)

export const useSiteData = () => {
    const context = useContext(Site)
    if (!context) {
        throw new Error('useFormState deve ser usado dentro de um FormStateProvider')
    }
    return context
}

export const SiteDataProvider: React.FC<SiteDataProps> = ({ children }) => {
    const [SiteData, setSiteData] = useState(null);
    return (
        <Site.Provider value={{ setSiteData, SiteData }}>
            {children}
        </Site.Provider>
    )
}
