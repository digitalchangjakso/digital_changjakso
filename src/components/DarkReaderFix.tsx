'use client'

import { useEffect } from 'react'

export default function DarkReaderFix() {
    useEffect(() => {
        // Dark Reader와의 hydration 충돌 방지
        const handleDarkReader = () => {
            // Dark Reader가 추가한 속성들을 정규화
            const elements = document.querySelectorAll('[data-darkreader-inline-stroke], [data-darkreader-inline-fill]')
            elements.forEach((element) => {
                if (element instanceof SVGElement) {
                    // SVG 요소의 stroke와 fill 속성 정규화
                    if (element.hasAttribute('data-darkreader-inline-stroke')) {
                        element.style.setProperty('--darkreader-inline-stroke', 'currentColor', 'important')
                    }
                    if (element.hasAttribute('data-darkreader-inline-fill')) {
                        element.style.setProperty('--darkreader-inline-fill', 'currentColor', 'important')
                    }
                }
            })
        }

        // 초기 실행
        handleDarkReader()

        // Dark Reader 속성 변화 감지
        const observer = new MutationObserver((mutations) => {
            let shouldHandle = false
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' &&
                    mutation.attributeName?.startsWith('data-darkreader')) {
                    shouldHandle = true
                }
            })

            if (shouldHandle) {
                // 약간의 지연을 두고 실행하여 Dark Reader가 완전히 적용된 후 처리
                setTimeout(handleDarkReader, 10)
            }
        })

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-darkreader-scheme', 'data-darkreader-mode', 'data-darkreader-inline-stroke', 'data-darkreader-inline-fill']
        })

        // 모든 SVG 요소 관찰
        observer.observe(document.body, {
            attributes: true,
            subtree: true,
            attributeFilter: ['data-darkreader-inline-stroke', 'data-darkreader-inline-fill', 'style']
        })

        return () => observer.disconnect()
    }, [])

    return null
}
