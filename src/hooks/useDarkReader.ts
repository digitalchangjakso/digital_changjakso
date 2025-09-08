'use client'

import { useEffect, useState } from 'react'

export function useDarkReader() {
    const [isDarkReaderActive, setIsDarkReaderActive] = useState(false)

    useEffect(() => {
        // Dark Reader 감지
        const checkDarkReader = () => {
            const hasDarkReader = document.documentElement.hasAttribute('data-darkreader-scheme') ||
                document.documentElement.hasAttribute('data-darkreader-mode') ||
                document.querySelector('[data-darkreader-inline-stroke]') !== null

            setIsDarkReaderActive(hasDarkReader)
        }

        // 초기 체크
        checkDarkReader()

        // MutationObserver로 Dark Reader 속성 변화 감지
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' &&
                    (mutation.attributeName?.startsWith('data-darkreader') ||
                        mutation.attributeName === 'style')) {
                    checkDarkReader()
                }
            })
        })

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-darkreader-scheme', 'data-darkreader-mode', 'style']
        })

        return () => observer.disconnect()
    }, [])

    return { isDarkReaderActive }
}
