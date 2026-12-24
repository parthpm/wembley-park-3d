// tail.swift <film.mp4> <from frame> <out.mp4> <h264|hevc> <bits per second>
// The film from that frame on, encoded again with the settings of encode.swift, so that it begins with a whole picture. keyframe.py then puts it behind the untouched first part.
import AVFoundation
import VideoToolbox
let a=CommandLine.arguments,from=Int(a[2])!,out=URL(fileURLWithPath:a[3]),hevc=a[4]=="hevc",rate=Int(a[5])!
let asset=AVURLAsset(url:URL(fileURLWithPath:a[1])),tr=asset.tracks(withMediaType:.video)[0]
/* the same range of brightness numbers as the first part: one bit in the settings of the decoder, which must be the same for both */
let full=(CMFormatDescriptionGetExtension(tr.formatDescriptions[0] as! CMFormatDescription,extensionKey:kCMFormatDescriptionExtension_FullRangeVideo) as? Bool) ?? false
let r=try AVAssetReader(asset:asset),o=AVAssetReaderTrackOutput(track:tr,outputSettings:[kCVPixelBufferPixelFormatTypeKey as String:full ? kCVPixelFormatType_420YpCbCr8BiPlanarFullRange:kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange,kCVPixelBufferIOSurfacePropertiesKey as String:[:] as [String:Any]])
r.add(o);r.startReading();var F:[CVPixelBuffer]=[],n=0
while let s=o.copyNextSampleBuffer(){if let b=CMSampleBufferGetImageBuffer(s){if n>=from{/* the first film did not write where the colour samples sit: the settings must be the same to the bit */for k in[kCVImageBufferChromaLocationTopFieldKey,kCVImageBufferChromaLocationBottomFieldKey]{CVBufferRemoveAttachment(b,k)};F.append(b)};n+=1}}
let W=CVPixelBufferGetWidth(F[0]),H=CVPixelBufferGetHeight(F[0]),fps:Int32=60
try? FileManager.default.removeItem(at:out);let w=try AVAssetWriter(outputURL:out,fileType:.mp4)
var comp:[String:Any]=[AVVideoAverageBitRateKey:rate,AVVideoMaxKeyFrameIntervalKey:1200,AVVideoExpectedSourceFrameRateKey:60,AVVideoAllowFrameReorderingKey:true]
if hevc{comp[AVVideoProfileLevelKey]=kVTProfileLevel_HEVC_Main_AutoLevel as String}else{comp[AVVideoProfileLevelKey]=AVVideoProfileLevelH264HighAutoLevel;comp[AVVideoH264EntropyModeKey]=AVVideoH264EntropyModeCABAC}
var set:[String:Any]=[AVVideoCodecKey:hevc ? AVVideoCodecType.hevc:AVVideoCodecType.h264,AVVideoWidthKey:W,AVVideoHeightKey:H,AVVideoCompressionPropertiesKey:comp,AVVideoColorPropertiesKey:[AVVideoColorPrimariesKey:AVVideoColorPrimaries_ITU_R_709_2,AVVideoTransferFunctionKey:AVVideoTransferFunction_IEC_sRGB,AVVideoYCbCrMatrixKey:AVVideoYCbCrMatrix_ITU_R_709_2]]
if a.count>6&&a[6]=="sw"{set[AVVideoEncoderSpecificationKey]=[kVTVideoEncoderSpecification_EnableHardwareAcceleratedVideoEncoder as String:false]}
let inp=AVAssetWriterInput(mediaType:.video,outputSettings:set);inp.expectsMediaDataInRealTime=false;inp.performsMultiPassEncodingIfSupported=true
let ad=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:inp,sourcePixelBufferAttributes:nil);w.add(inp);w.startWriting();w.startSession(atSourceTime:.zero)
let q=DispatchQueue(label:"e"),done=DispatchSemaphore(value:0)
func pass(){var L=[(0,F.count)];if let d=inp.currentPassDescription{L=d.sourceTimeRanges.map{let t=$0.timeRangeValue;return(max(0,Int((t.start.seconds*60).rounded())),t.end.isNumeric ? min(F.count,Int((t.end.seconds*60).rounded())):F.count)}}
 var i=0,k=L.first?.0 ?? 0
 inp.requestMediaDataWhenReady(on:q){while inp.isReadyForMoreMediaData{while i<L.count&&k>=L[i].1{i+=1;if i<L.count{k=L[i].0}};if i>=L.count{inp.markCurrentPassAsFinished();return}
  if !ad.append(F[k],withPresentationTime:CMTime(value:CMTimeValue(k),timescale:fps)){print("append failed",w.error as Any);exit(1)};k+=1}}}
inp.respondToEachPassDescription(on:q){if inp.currentPassDescription != nil{pass()}else{inp.markAsFinished();done.signal()}}
done.wait();w.endSession(atSourceTime:CMTime(value:CMTimeValue(F.count),timescale:fps));let s=DispatchSemaphore(value:0);w.finishWriting{s.signal()};s.wait();print(w.status == .completed ? "ok":"FAILED \(String(describing:w.error))",W,H,F.count,"of",n)
