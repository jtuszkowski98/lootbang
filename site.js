const modal=document.querySelector("dialog")
if(modal && modal.showModal){
 document.querySelectorAll(".shot").forEach(link=>link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  const img=modal.querySelector("img")
  img.src=link.href
  img.alt=link.querySelector("img").alt
  modal.showModal()
 })
 modal.onclick=e=>{if(e.target.tagName!=="IMG")modal.close()}
}
const form=document.querySelector("form")
if(form)form.onsubmit=e=>{
 e.preventDefault()
 const id=document.querySelector("#player").value.trim()
 if(!id)return
 const body="Dzień dobry,\nproszę o usunięcie konta LOOTBANG i powiązanych z nim danych.\nID lub nick gracza: "+id+"\nProszę o instrukcje potwierdzenia własności konta."
 const draft=document.querySelector("#draft")
 draft.querySelector("textarea").value=body
 draft.querySelector("a").href="mailto:lootbang.support@gmail.com?subject="+encodeURIComponent("Usunięcie konta LOOTBANG")+"&body="+encodeURIComponent(body)
 draft.hidden=false
 draft.querySelector("textarea").focus()
}
if(form)form.oninput=()=>document.querySelector("#draft").hidden=true
