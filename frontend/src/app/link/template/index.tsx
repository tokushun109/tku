import Image from 'next/image'
import Link from 'next/link'

import { NavigationType } from '@/types/enum/navigation'

import { DESCRIPTION, HERO_IMAGE } from '../constants'
import styles from './styles.module.scss'

import type { ShopLink, SocialLink } from '../constants'

type Props = {
    shopLinks: readonly ShopLink[]
    socialLinks: readonly SocialLink[]
}

const LinkTemplate = ({ shopLinks, socialLinks }: Props) => (
    <main className={styles['page']}>
        <div className={styles['content']}>
            <Image
                alt={HERO_IMAGE.alt}
                className={styles['hero-image']}
                height={HERO_IMAGE.height}
                priority
                sizes="(max-width: 600px) 100vw, (max-width: 1040px) 46vw, 470px"
                src={HERO_IMAGE.src}
                width={HERO_IMAGE.width}
            />
            <div className={styles['details']}>
                <div className={styles['identity']}>
                    <h1 className={styles['brand-name']}>とこりり</h1>
                    <p className={styles['roman-name']} lang="en">
                        tocoriri
                    </p>
                    <p className={styles['description']}>{DESCRIPTION}</p>
                </div>
                <nav aria-describedby="work-links-guidance" aria-labelledby="work-links-title" className={styles['shopping']}>
                    <h2 className={styles['section-title']} id="work-links-title">
                        作品を見る・購入する
                    </h2>
                    <p className={styles['shop-guidance']} id="work-links-guidance">
                        お持ちのアカウントに合わせて、ショップをお選びください。
                    </p>
                    <ul className={styles['work-links']}>
                        {shopLinks.map(({ href, name }) => (
                            <li key={href}>
                                <a aria-label={`${name}の作品一覧`} className={styles['work-link']} href={href} rel="noopener" target="_blank">
                                    {name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-labelledby="inquiry-title" className={styles['inquiry']}>
                    <h2 className={styles['section-title']} id="inquiry-title">
                        お問い合わせ
                    </h2>
                    <Link className={styles['inquiry-link']} href={NavigationType.Contact} prefetch={false}>
                        <span>とこりり公式サイトのフォームへ</span>
                    </Link>
                </nav>
                {socialLinks.length > 0 ? (
                    <nav aria-label="SNS" className={styles['social']}>
                        {socialLinks.length > 1 ? <h2 className={styles['section-title']}>SNS</h2> : null}
                        <ul className={styles['social-links']}>
                            {socialLinks.map(({ href, icon: Icon, name }) => (
                                <li key={href}>
                                    <a className={styles['social-link']} href={href} rel="noopener" target="_blank">
                                        {Icon ? (
                                            <span aria-hidden="true" className={styles['social-icon']}>
                                                <Icon fontSize="inherit" />
                                            </span>
                                        ) : null}
                                        <span className={styles['social-label']}>{name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ) : null}
            </div>
        </div>
    </main>
)

export default LinkTemplate
