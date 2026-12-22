// encode.swift <frames folder> <fps> <out.mp4> <h264|hevc> <bits per second> [hw|sw] [height] [take every nth picture]
// PNG pictures -> film, with the Mac's own encoder. Index at the front, colours marked as sRGB so the page shows them exactly like its own canvas.
import AVFoundation
import AppKit
import VideoToolbox
let a=CommandLine.arguments,dir=a[1],fps=Int32(a[2])!,out=URL(fileURLWithPath:a[3]),hevc=a[4]=="hevc",rate=Int(a[5])!,sw=a.count>6&&a[6]=="sw"
let nth=a.count>8 ? Int(a[8])!:1
let F=try FileManager.default.contentsOfDirectory(atPath:dir).filter{$0.hasSuffix(".png")}.sorted().enumerated().filter{$0.offset%nth==0}.map{$0.element}
func img(_ f:String)->CGImage{let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:dir+"/"+f) as CFURL,nil)!;return CGImageSourceCreateImageAtIndex(s,0,nil)!}
let i0=img(F[0]),H=a.count>7 ? Int(a[7])!:i0.height,W=Int((Double(i0.width*H)/Double(i0.height)/2).rounded())*2
try? FileManager.default.removeItem(at:out)
let w=try AVAssetWriter(outputURL:out,fileType:.mp4);w.shouldOptimizeForNetworkUse=true
var comp:[String:Any]=[AVVideoAverageBitRateKey:rate,AVVideoMaxKeyFrameIntervalKey:Int(fps)*20,AVVideoExpectedSourceFrameRateKey:Int(fps),AVVideoAllowFrameReorderingKey:true]
if hevc{comp[AVVideoProfileLevelKey]=kVTProfileLevel_HEVC_Main_AutoLevel as String}else{comp[AVVideoProfileLevelKey]=AVVideoProfileLevelH264HighAutoLevel;comp[AVVideoH264EntropyModeKey]=AVVideoH264EntropyModeCABAC}
var set:[String:Any]=[AVVideoCodecKey:hevc ? AVVideoCodecType.hevc:AVVideoCodecType.h264,AVVideoWidthKey:W,AVVideoHeightKey:H,AVVideoCompressionPropertiesKey:comp,
 AVVideoColorPropertiesKey:[AVVideoColorPrimariesKey:AVVideoColorPrimaries_ITU_R_709_2,AVVideoTransferFunctionKey:AVVideoTransferFunction_IEC_sRGB,AVVideoYCbCrMatrixKey:AVVideoYCbCrMatrix_ITU_R_709_2]]
if sw{set[AVVideoEncoderSpecificationKey]=[kVTVideoEncoderSpecification_EnableHardwareAcceleratedVideoEncoder as String:false]}
let inp=AVAssetWriterInput(mediaType:.video,outputSettings:set);inp.expectsMediaDataInRealTime=false;inp.performsMultiPassEncodingIfSupported=true
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:inp,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:W,kCVPixelBufferHeightKey as String:H,kCVPixelBufferIOSurfacePropertiesKey as String:[:] as [String:Any]])
w.add(inp);guard w.startWriting() else{print(w.error!);exit(1)};w.startSession(atSourceTime:.zero)
let cs=CGColorSpace(name:CGColorSpace.sRGB)!,q=DispatchQueue(label:"e"),done=DispatchSemaphore(value:0)
func buf(_ k:Int)->CVPixelBuffer{var b:CVPixelBuffer?;CVPixelBufferPoolCreatePixelBuffer(nil,ad.pixelBufferPool!,&b);let p=b!;CVPixelBufferLockBaseAddress(p,[]);let c=CGContext(data:CVPixelBufferGetBaseAddress(p),width:W,height:H,bitsPerComponent:8,bytesPerRow:CVPixelBufferGetBytesPerRow(p),space:cs,bitmapInfo:CGImageAlphaInfo.noneSkipFirst.rawValue|CGBitmapInfo.byteOrder32Little.rawValue)!
 let s=img(F[k]);c.interpolationQuality=W==i0.width ? .none:.high;c.draw(s.copy(colorSpace:cs) ?? s,in:CGRect(x:0,y:0,width:W,height:H));CVPixelBufferUnlockBaseAddress(p,[])
 for(k,v)in[(kCVImageBufferColorPrimariesKey,kCVImageBufferColorPrimaries_ITU_R_709_2),(kCVImageBufferTransferFunctionKey,kCVImageBufferTransferFunction_sRGB),(kCVImageBufferYCbCrMatrixKey,kCVImageBufferYCbCrMatrix_ITU_R_709_2)]{CVBufferSetAttachment(p,k,v,.shouldPropagate)}
 return p}
var passes=0
func pass(){var ranges:[(Int,Int)]=[(0,F.count)];if let d=inp.currentPassDescription{ranges=d.sourceTimeRanges.map{r in let t=r.timeRangeValue;let s=Int((t.start.seconds*Double(fps)).rounded());let e=t.end.isNumeric ? Int((t.end.seconds*Double(fps)).rounded()):F.count;return(max(0,s),min(F.count,e))}}
 passes+=1;var r=0,k=ranges.first?.0 ?? 0
 inp.requestMediaDataWhenReady(on:q){while inp.isReadyForMoreMediaData{
  while r<ranges.count&&k>=ranges[r].1{r+=1;if r<ranges.count{k=ranges[r].0}}
  if r>=ranges.count{inp.markCurrentPassAsFinished();return}
  let ok=autoreleasepool{ad.append(buf(k),withPresentationTime:CMTime(value:CMTimeValue(k),timescale:fps))};if !ok{print("append failed",w.error as Any);done.signal();return};k+=1}}}
inp.respondToEachPassDescription(on:q){if inp.currentPassDescription != nil{pass()}else{inp.markAsFinished();done.signal()}}
done.wait();w.endSession(atSourceTime:CMTime(value:CMTimeValue(F.count),timescale:fps));let s2=DispatchSemaphore(value:0);w.finishWriting{s2.signal()};s2.wait()
let sz=(try FileManager.default.attributesOfItem(atPath:out.path)[.size] as! Int);print(w.status == .completed ? "ok":"FAILED \(String(describing:w.error))","\(W)x\(H)",F.count,"frames",passes,"passes",sz,"bytes")
