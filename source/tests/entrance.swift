// entrance.swift (swiftc -O) <url> <WxH> <phone|desk> <seconds> <out prefix> <t1,t2,..> [inject.js] [visits]: opens the page in WebKit, takes pictures of the real window at these times (also while the page is busy), prints messages. visits=2: loads twice, pictures on the last
import Cocoa
import WebKit
let A=CommandLine.arguments, WH=A[2].split(separator:"x").map{Double($0)!}, phone=A[3]=="phone", secs=Double(A[4])!, out=A[5], times=A[6].split(separator:",").map{Double($0)!}
let visits=A.count>8 ? Int(A[8])! : 1
typealias CG=@convention(c)(CGRect,UInt32,UInt32,UInt32)->Unmanaged<CGImage>?
let cg=unsafeBitCast(dlsym(UnsafeMutableRawPointer(bitPattern:-2),"CGWindowListCreateImage"),to:CG.self)
setbuf(stdout,nil)
class H:NSObject,WKScriptMessageHandler,WKNavigationDelegate{
 var t0=Date(),visit=0
 func say(_ s:String){print(String(format:"%.2f ",Date().timeIntervalSince(t0))+s)}
 func userContentController(_ c:WKUserContentController,didReceive m:WKScriptMessage){let s="\(m.body)";say(s);if s.hasPrefix("VISIT-END"){DispatchQueue.main.asyncAfter(deadline:.now()+1){self.go()}}}
 func webViewWebContentProcessDidTerminate(_ w:WKWebView){say("PAGE PROCESS DIED")}
 func webView(_ w:WKWebView,didFailProvisionalNavigation n:WKNavigation!,withError e:Error){say("FAIL \(e)")}
 func go(){visit+=1;if visit>visits{return};t0=Date();print("--- visit \(visit)");v.load(URLRequest(url:URL(string:A[1])!));if visit<visits{return}
  for t in times{DispatchQueue.main.asyncAfter(deadline:.now()+t){self.shot(t)}}
  DispatchQueue.main.asyncAfter(deadline:.now()+secs){v.evaluateJavaScript("JSON.stringify({play:window.PLAY|0,ride:window.RIDE|0,ready:!!window.READY,err:window.STOPPED,msg:(document.querySelector('#msg')||{}).textContent})"){r,e in self.say("END \(r ?? "nil") \(e.map{"\($0)"} ?? "")");exit(0)};DispatchQueue.main.asyncAfter(deadline:.now()+4){exit(0)}}}
 func shot(_ t:Double){guard let i=cg(.null,1<<3,UInt32(w.windowNumber),1<<0|1<<3)?.takeRetainedValue() else{say("no picture");return};say("picture \(t)");let b=NSBitmapImageRep(cgImage:i);DispatchQueue.global().async{try? b.representation(using:.jpeg,properties:[.compressionFactor:0.86])?.write(to:URL(fileURLWithPath:out+"_\(t).jpg"))}}
}
let app=NSApplication.shared;app.setActivationPolicy(.accessory)
let h=H(),cf=WKWebViewConfiguration();cf.websiteDataStore = .nonPersistent();cf.mediaTypesRequiringUserActionForPlayback=[]
let js="""
{const P=s=>webkit.messageHandlers.log.postMessage(s);addEventListener('error',e=>P('ERROR '+(e.message||('could not load '+(e.target.src||e.target.href)))+' @'+e.lineno+':'+e.colno),true);addEventListener('unhandledrejection',e=>P('REJECTED '+(e.reason&&(e.reason.message||e.reason.type||e.reason))));
for(const k of['error','warn']){const o=console[k];console[k]=(...a)=>{P(k+': '+a.map(x=>x&&x.stack?x.message+' '+x.stack:String(x)).join(' ').slice(0,400));o.apply(console,a)}}
let p=0,r=0;setInterval(()=>{if(window.PLAY&&!p){p=1;P('PLAY '+Math.round(PLAY))}if(window.RIDE&&!r){r=1;P('RIDE '+Math.round(RIDE)+' '+JSON.stringify(window.FILMLOG||''))}},20);
\(phone ? "const mm=window.matchMedia.bind(window);window.matchMedia=q=>/pointer:\\s*coarse/.test(q)?{matches:true,addEventListener(){},removeEventListener(){}}:mm(q);Object.defineProperty(navigator,'maxTouchPoints',{value:5});" : "")}
"""
if A.count>7,A[7] != "-",let x=try? String(contentsOfFile:A[7],encoding:.utf8){cf.userContentController.addUserScript(WKUserScript(source:x,injectionTime:.atDocumentStart,forMainFrameOnly:true))}
cf.userContentController.addUserScript(WKUserScript(source:js,injectionTime:.atDocumentStart,forMainFrameOnly:true));cf.userContentController.add(h,name:"log")
let r=NSRect(x:20,y:20,width:WH[0],height:WH[1])
let w=NSWindow(contentRect:r,styleMask:[.borderless],backing:.buffered,defer:false),v=WKWebView(frame:NSRect(origin:.zero,size:r.size),configuration:cf)
do{let q=NSSelectorFromString("_setWindowOcclusionDetectionEnabled:");if v.responds(to:q){typealias F=@convention(c)(AnyObject,Selector,Bool)->Void;unsafeBitCast(v.method(for:q),to:F.self)(v,q,false)}}
let act=ProcessInfo.processInfo.beginActivity(options:[.userInitiated,.latencyCritical],reason:"measure")
v.navigationDelegate=h;w.contentView=v;w.level=NSWindow.Level(rawValue:-1);w.orderBack(nil)
h.go();app.run()
