import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Hero } from './Hero'
import { Lang, base, path, consultation, whatsapp, phone } from '@/lib/site'
import { practices, practicePath } from '@/lib/practices'
export function practiceMeta(lang: Lang, slug: string) {
 const p=practices.find(x=>x[0]===slug); if(!p) return {};
 const sq=lang==='sq', title=(sq?p[2]:p[1])+' | Lekgegaj Consulting';
 return {title,description:sq?p[4]:p[3],alternates:{canonical:base+practicePath(lang,slug),languages:{en:base+practicePath('en',slug),sq:base+practicePath('sq',slug)}},openGraph:{title,description:sq?p[4]:p[3],url:base+practicePath(lang,slug),images:[base+'/og.jpg']}}
}
export function Practice({lang,slug}:{lang:Lang;slug:string}) {
 const p=practices.find(x=>x[0]===slug); if(!p) notFound();
 const sq=lang==='sq', tr=(en:string,s:string)=>sq?s:en;
 return <><Hero lang={lang} page="services" detail={{title:sq?p[2]:p[1],image:p[7],alternate:practicePath(sq?'en':'sq',slug)}}/><main id="main"><section className="wrap split"><div><a className="textlink" href={path(lang,'services')}>{tr('All practice areas','Të gjitha fushat e praktikës')}</a><h2>{tr('How we can help','Si mund t’ju ndihmojmë')}</h2><p>{sq?p[4]:p[3]}</p><h3>{tr('Typical enquiries','Kërkesa tipike')}</h3><p>{sq?p[6]:p[5]}</p></div><Image src={'/'+p[7]+'.webp'} alt="" width={780} height={550}/></section><section className="light-band"><div className="wrap"><h2>{tr('Our approach','Qasja jonë')}</h2><div className="benefits">{[[tr('Listen','Dëgjojmë'),tr('Understand your circumstances and priorities.','Kuptojmë rrethanat dhe prioritetet tuaja.')],[tr('Review','Shqyrtojmë'),tr('Discuss documents, relevant issues and scope.','Diskutojmë dokumentet, çështjet përkatëse dhe fushën e asistencës.')],[tr('Plan','Planifikojmë'),tr('Agree on the next steps and practical arrangements.','Përcaktojmë së bashku hapat e radhës dhe organizimin praktik.')]].map(([a,b],i)=><article key={a}><em>0{i+1}</em><h3>{a}</h3><p>{b}</p></article>)}</div></div></section><section className="consult-band"><div className="wrap"><h2>{tr('Discuss your matter','Diskutoni çështjen tuaj')}</h2><a className="gold" href={consultation(lang)}>{tr('Request consultation','Kërkoni konsultë')}</a><a href={phone}>{tr('Call us','Na telefononi')}</a></div></section></main><a className="floating-chat" href={whatsapp}>WhatsApp</a><footer><div className="wrap"><a href={path(lang,'contact')}>{tr('Contact our office','Kontaktoni zyrën tonë')}</a><a href={path(lang,'privacy')}>{tr('Privacy Policy','Privatësia')}</a><a href={path(lang,'disclaimer')}>{tr('Legal Disclaimer','Njoftim ligjor')}</a><p>© 2026 Lekgegaj Consulting</p></div></footer></>
}
